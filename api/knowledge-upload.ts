import type { VercelRequest, VercelResponse } from "@vercel/node";

function authorized(req: VercelRequest) {
  const token = req.headers.authorization?.replace(/^Bearer\\s+/i, "");
  return Boolean(process.env.SVCORE_ADMIN_TOKEN && token && token === process.env.SVCORE_ADMIN_TOKEN);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  return res.status(503).json({
    error: "Document uploads are paused until secure sign-in, per-account storage and server-side access controls are implemented. Do not upload customer or confidential documents to the shared prototype."
  });
}
