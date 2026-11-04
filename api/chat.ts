import type { VercelRequest, VercelResponse } from "@vercel/node";

const json = (res: VercelResponse, status: number, body: unknown) => res.status(status).json(body);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed" });
  }

  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const language = req.body?.language === "hi" ? "hi" : "en";
  if (!message || message.length > 1200) {
    return json(res, 400, { error: "Enter a question under 1,200 characters." });
  }

  // Do not query a single shared vector store for multiple visitors.
  // This endpoint stays paused until authenticated, account-specific retrieval is implemented.
  return json(res, 503, {
    reply: language === "hi"
      ? "SVCORE AI ka private account workspace abhi setup nahi hua hai. Public demo aapke private documents se connected nahi hai. Kripya confidential files upload na karein."
      : "Private, account-specific workspaces are not active yet. The public demo is not connected to your private documents. Please do not upload confidential files.",
    setupRequired: true
  });
}
