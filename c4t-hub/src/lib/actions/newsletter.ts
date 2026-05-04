"use server";

import { z } from "zod";

const SubscribeSchema = z.object({
  email: z.email("Please enter a valid email address"),
});

export type SubscribeResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

export async function subscribeToNewsletter(
  formData: FormData,
): Promise<SubscribeResult> {
  const parsed = SubscribeSchema.safeParse({
    email: String(formData.get("email") ?? "").trim(),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid email" };
  }

  // TODO: persist to Supabase `subscribers` table and send Resend email
  // with the GPA 3.5+ Study Stack PDF once the asset is provided.
  // For now we log so you can see submissions during local dev.
  console.info("[newsletter] subscribed:", parsed.data.email);

  return {
    ok: true,
    message: "🍵 收到！PDF 一陣會 send 去你 inbox（記得 check spam）。",
  };
}
