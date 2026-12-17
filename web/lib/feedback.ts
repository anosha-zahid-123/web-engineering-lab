import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface Feedback {
  name: string;
  message: string;
}

const file = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  const text = await readFile(file, "utf8");
  return JSON.parse(text) as Feedback[];
}

export async function saveFeedback(feedback: Feedback) {
  const allFeedback = await getFeedback();
  allFeedback.push(feedback);

  await writeFile(file, JSON.stringify(allFeedback, null, 2));
}
