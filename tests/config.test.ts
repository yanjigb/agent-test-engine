import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { loadConfig } from "../src/config/config";

describe("loadConfig", () => {
  let root: string | undefined;

  afterEach(() => {
    if (root) {
      rmSync(root, { recursive: true, force: true });
      root = undefined;
    }
  });

  it("applies generation defaults when generation is omitted or empty", () => {
    root = mkdtempSync(path.join(tmpdir(), "agent-test-config-"));
    const configDirectory = path.join(root, ".agent-test");
    mkdirSync(configDirectory);
    const configFile = path.join(configDirectory, "config.yaml");

    writeFileSync(configFile, "mode: standard\n");
    expect(loadConfig(root).generation).toEqual({ requireHumanReview: true });

    writeFileSync(configFile, "generation: {}\n");
    expect(loadConfig(root).generation).toEqual({ requireHumanReview: true });
  });
});
