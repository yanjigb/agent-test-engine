import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { z } from "zod";

const ConfigSchema = z.object({
  mode: z.enum([
    "fast",
    "standard",
    "deep",
    "mission-critical"
  ]).default("standard"),

  riskThreshold: z.number().min(0).max(100).default(60),

  generation: z.object({
    requireHumanReview: z.boolean().default(true)
  }).prefault({})
});

export function loadConfig(root = process.cwd()) {
  const file = path.join(
    root,
    ".agent-test",
    "config.yaml"
  );

  const raw = YAML.parse(fs.readFileSync(file, "utf8"));

  return ConfigSchema.parse(raw);
}