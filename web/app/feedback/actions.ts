"use server";

import { revalidatePath } from "next/cache";
import { saveFeedback as saveFeedbackToFile } from "@/lib/feedback";

export async function saveFeedback(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !message) {
    return;
  }

  await saveFeedbackToFile({ name, message });

  revalidatePath("/feedback");
}
