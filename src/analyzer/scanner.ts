import fg from "fast-glob";
import path from "node:path";
import fs from "node:fs";

export async function scanRepository(root: string) {
  const files = await fg(
    ["src/**/*.{ts,tsx,js,jsx}"],
    {
      cwd: root,
      ignore: ["**/node_modules/**", "**/dist/**"]
    }
  );

  return {
    root,
    totalFiles: files.length,
    files: files.map(file => ({
      path: file,
      content: fs.readFileSync(
        path.join(root, file),
        "utf8"
      )
    }))
  };
}