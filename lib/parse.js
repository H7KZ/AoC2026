import { readFileSync } from "node:fs"
import { join } from "node:path"

// Reads a file from dir with "\n" line endings and no trailing newlines.
export function read(dir, name) {
  return readFileSync(join(dir, name), "utf8")
    .replace(/^﻿/, "")
    .replaceAll("\r\n", "\n")
    .replace(/\n+$/, "")
}

export const lines = (s) => s.split("\n")
export const blocks = (s) => s.split("\n\n")
