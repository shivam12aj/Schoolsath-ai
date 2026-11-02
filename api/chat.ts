import type { VercelRequest, VercelResponse } from "@vercel/node";

type ChatBody = { message?: unknown; language?: unknown };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = (req.body ?? {}) as ChatBody;
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const language = body.language === "hi" ? "hi" : "en";

  if (!message || message.length > 1200) {
    return res.status(400).json({ reply: language === "hi" ? "कृपया 1,200 अक्षरों से छोटा सवाल लिखें।" : "Please enter a question under 1,200 characters." });
  }

  // Deliberately fail closed until an approved school knowledge base and AI provider
  // are configured. Never invent admissions, fees, dates, timings or policies.
  return res.status(200).json({
    reply: language === "hi"
      ? "इस प्रोटोटाइप में स्कूल की सत्यापित जानकारी और AI सेवा अभी जोड़ी नहीं गई है। मैं फीस, तारीख़ या नियम का अनुमान नहीं लगाऊँगा। कृपया स्कूल कार्यालय से पुष्टि करें।"
      : "Verified school information and the AI service have not been connected to this prototype yet. I won’t guess fees, dates or policies. Please confirm with the school office."
  });
}