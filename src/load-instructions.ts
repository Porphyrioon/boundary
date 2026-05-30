import { readdirSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

function instructionDirs(): string[] {
  return [
    join(__dirname, "instructions"),
    join(__dirname, "..", "src", "instructions"),
  ];
}

export async function loadInstructions(): Promise<string> {
  for (const dir of instructionDirs()) {
    try {
      const files = readdirSync(dir)
        .filter((file) => file.endsWith(".md") && !file.startsWith("PLACEHOLDER"))
        .sort();

      if (files.length === 0) return "";

      return files
        .map((file) => readFileSync(join(dir, file), "utf-8"))
        .join("\n\n---\n\n");
    } catch {
      // Try the next candidate directory.
    }
  }

  return "";
}
