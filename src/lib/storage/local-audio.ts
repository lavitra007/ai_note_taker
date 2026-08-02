import "server-only";

import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const audioDirectory = path.join(process.cwd(), "data", "audio");

function absolutePath(fileName: string) {
  if (path.basename(fileName) !== fileName) throw new Error("Invalid local audio path.");
  return path.join(audioDirectory, fileName);
}

export async function saveLocalAudio(input: { bytes: ArrayBuffer; originalName: string }) {
  await mkdir(audioDirectory, { recursive: true });
  const safeName = input.originalName.replace(/[^a-zA-Z0-9._-]/g, "-");
  const fileName = `${randomUUID()}-${safeName}`;
  await writeFile(absolutePath(fileName), Buffer.from(input.bytes));
  return fileName;
}

export async function removeLocalAudio(fileName: string) {
  await rm(absolutePath(fileName), { force: true });
}
