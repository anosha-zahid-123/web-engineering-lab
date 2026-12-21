import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export interface ApiFeedback {
  id: number;
  name: string;
  message: string;
}

const file = path.join(process.cwd(), "data", "api-feedback.json");

export async function getApiFeedback(): Promise<ApiFeedback[]> {
  try {
    const text = await readFile(file, "utf8");
    return JSON.parse(text) as ApiFeedback[];
  } catch {
    return [];
  }
}

export async function saveApiFeedback(item: ApiFeedback) {
  await mkdir(path.dirname(file), { recursive: true });

  const allFeedback = await getApiFeedback();
  allFeedback.push(item);

  await writeFile(file, JSON.stringify(allFeedback, null, 2));
}
