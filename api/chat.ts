import type { VercelRequest, VercelResponse } from "@vercel/node";

const json = (res: VercelResponse, status: number, body: unknown) => res.status(status).json(body);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return json(res, 405, { error: "Method not allowed" }); }
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const language = req.body?.language === "hi" ? "Hindi/Hinglish" : "English";
  if (!message || message.length > 1200) return json(res, 400, { error: "Enter a question under 1,200 characters." });
  if (!process.env.OPENAI_API_KEY || !process.env.SCHOOL_VECTOR_STORE_ID) {
    return json(res, 503, { reply: "SchoolSathi is in setup mode. The school knowledge base and AI API are not configured yet. I will not guess school-specific information.", setupRequired: true });
  }
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_CHAT_MODEL || "gpt-5.5",
        instructions: [
          "You are SchoolSathi, a school-parent information assistant.",
          "Answer school-specific questions ONLY from retrieved files in the connected school knowledge base.",
          "Never invent or infer fees, dates, timings, eligibility, policies, staff details, transport routes, exam results or contact details.",
          "If file search does not provide clear current evidence, say you cannot verify it and offer a human school-office handoff.",
          "If sources conflict or look outdated, disclose the conflict and escalate to staff.",
          "Never make admissions, disciplinary, fee-waiver, medical or emergency decisions.",
          "Do not request OTPs, passwords, payment PINs or unnecessary sensitive student data.",
          `Reply in ${language} unless the parent clearly requests another language.`,
          "Keep the answer concise and include source document name when available."
        ].join("\\n"),
        input: message,
        tools: [{ type: "file_search", vector_store_ids: [process.env.SCHOOL_VECTOR_STORE_ID] }],
        store: false
      })
    });
    const data = await response.json() as { output_text?: string; error?: { message?: string } };
    if (!response.ok) return json(res, 502, { error: data.error?.message || "AI provider request failed." });
    const reply = typeof data.output_text === "string" && data.output_text.trim()
      ? data.output_text.trim()
      : "I could not find a verified answer in the school information. Please contact the school office.";
    return json(res, 200, { reply, grounded: true });
  } catch {
    return json(res, 500, { error: "The assistant is temporarily unavailable. Please try again." });
  }
}
