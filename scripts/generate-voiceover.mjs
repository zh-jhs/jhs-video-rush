#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { readFile, rename, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const videoName = process.argv[2] ?? "charizard";
const apiKey = process.env.SILICONFLOW_API_KEY;
const voiceoverPath = join(projectRoot, "src/videos", `${videoName}.voiceover.json`);

if (!apiKey) {
  throw new Error("Set SILICONFLOW_API_KEY before running this script.");
}

const voiceover = JSON.parse(await readFile(voiceoverPath, "utf8"));
const outputPath = (assetPath) => join(projectRoot, "public/assets", assetPath);
const fps = voiceover.fps ?? 60;

const getDuration = (path) => {
  const result = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
    { encoding: "utf8" },
  );

  return result.status === 0 ? Number.parseFloat(result.stdout.trim()) : null;
};

const atempoFilters = (ratio) => {
  const filters = [];
  let remaining = ratio;

  while (remaining > 2) {
    filters.push(2);
    remaining /= 2;
  }

  while (remaining < 0.5) {
    filters.push(0.5);
    remaining /= 0.5;
  }

  filters.push(remaining);
  return filters.map((value) => `atempo=${value.toFixed(6)}`).join(",");
};

const fitDuration = async ({ path, duration, targetDuration, targetRatio = 0.96 }) => {
  if (duration == null) {
    return null;
  }

  const desired = targetDuration * targetRatio;
  if (Math.abs(duration - desired) < 0.18) {
    return duration;
  }

  const tempPath = `${path}.tmp.mp3`;
  const ratio = duration / desired;
  const result = spawnSync(
    "ffmpeg",
    ["-y", "-i", path, "-filter:a", atempoFilters(ratio), "-vn", tempPath],
    { encoding: "utf8" },
  );

  if (result.status !== 0) {
    throw new Error(result.stderr);
  }

  await rename(tempPath, path);
  return getDuration(path);
};

const normalizeSpeechText = (text) => text.replace(/^\[S[12]\]\s*/u, "").trim();

const createSpeech = async ({ input, target, speed }) => {
  const payload = {
    model: voiceover.model,
    input: input.trim(),
    voice: voiceover.voice,
    response_format: voiceover.responseFormat,
    sample_rate: voiceover.sampleRate,
    stream: false,
    speed,
    gain: voiceover.gain ?? 0,
  };

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch("https://api.siliconflow.cn/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      await writeFile(target, Buffer.from(await response.arrayBuffer()));
      return getDuration(target);
    }

    const body = await response.text();
    if (attempt === 3) {
      throw new Error(`SiliconFlow failed: ${response.status} ${body}`);
    }
  }

  return null;
};

const totalDuration =
  voiceover.durationSeconds ??
  (voiceover.durationInFrames != null
    ? voiceover.durationInFrames / fps
    : Math.max(...voiceover.segments.map((segment) => segment.to)) / fps);

if (voiceover.audio) {
  const target = outputPath(voiceover.audio);
  await mkdir(dirname(target), { recursive: true });

  const input = voiceover.segments.map((segment) => normalizeSpeechText(segment.text)).join("\n");
  const duration = await createSpeech({
    input,
    target,
    speed: voiceover.speed ?? 1,
  });
  const audioDuration = duration == null ? "unknown" : `${duration.toFixed(2)}s`;
  const fittedDuration = await fitDuration({
    path: target,
    duration,
    targetDuration: totalDuration,
    targetRatio: voiceover.fitRatio ?? 0.96,
  });
  const fittedLabel = fittedDuration == null ? "unknown" : `${fittedDuration.toFixed(2)}s`;
  console.log(
    `single ${voiceover.audio} target=${totalDuration.toFixed(2)}s audio=${audioDuration} fitted=${fittedLabel} speed=${(
      voiceover.speed ?? 1
    ).toFixed(2)}`,
  );
  process.exit(0);
}

for (const [index, segment] of voiceover.segments.entries()) {
  if (!segment.audio) {
    throw new Error(`Segment ${segment.key ?? index + 1} is missing audio.`);
  }

  const target = outputPath(segment.audio);
  await mkdir(dirname(target), { recursive: true });

  const targetDuration = (segment.to - segment.from) / fps;
  const speed = voiceover.speed ?? segment.speed ?? 1;
  const input = normalizeSpeechText(segment.text);
  const duration = await createSpeech({ input, target, speed });
  const audioDuration = duration == null ? "unknown" : `${duration.toFixed(2)}s`;
  const overflow = duration != null && duration > targetDuration ? " over" : "";
  console.log(
    `${String(index + 1).padStart(2, "0")} ${segment.from}-${segment.to} target=${targetDuration.toFixed(
      2,
    )}s audio=${audioDuration}${overflow} speed=${speed.toFixed(2)} ${segment.audio}`,
  );
}
