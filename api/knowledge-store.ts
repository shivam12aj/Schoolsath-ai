import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const token = req.headers.authorization?.replace(/^Bearer\\s+/i, "");
  return res.status(503).json({
    error: "Customer knowledge-base setup is paused until secure sign-in and account-specific data isolation are implemented. Do not create a shared customer knowledge base."
  });
}
