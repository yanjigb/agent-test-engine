import path from "node:path";
import { access } from "node:fs/promises";
import fg from "fast-glob";

export interface ScanResult {
  root: string;
  files: string[];
  totalFiles: number;
}

export async function scanRepository(
  targetPath: string,
  extensions: string[] = ["ts", "tsx", "js", "jsx"]
): Promise<ScanResult> {
  const root = path.resolve(targetPath);

  await access(root);

  const patterns = extensions.map((extension) => {
    return `**/*.${extension}`;
  });

  const files = await fg(patterns, {
    cwd: root,
    onlyFiles: true,
    absolute: false,
    ignore: [
      "**/node_modules/**",
      "**/.git/**",
      "**/dist/**",
      "**/build/**",
      "**/coverage/**",
      "**/.next/**"
    ]
  });

  files.sort();

  return {
    root,
    files,
    totalFiles: files.length
  };
}