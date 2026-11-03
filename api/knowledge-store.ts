import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const token = req.headers.authorization?.replace(/^Bearer\\s+/i, "");
  if (!process.env.SCHOOL_ADMIN_TOKEN || token !== process.env.SCHOOL_ADMIN_TOKEN) return res.status(401).json({ error: "Unauthorized admin request." });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "OPENAI_API_KEY is missing." });
  if (process.env.SCHOOL_VECTOR_STORE_ID) return res.status(409).json({ error: "SCHOOL_VECTOR_STORE_ID is already configured. Remove it only if you intentionally want a new knowledge base." });
  try {
    const response = await fetch("https://api.openai.com/v1/vector_stores", {
      method: "POST", headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json", "OpenAI-Beta": "assistants=v2" },
      body: JSON.stringify({ name: "SchoolSathi Approved School Knowledge Base" })
    });
    const data = await response.json() as { id?: string; error?: { message?: string } };
    if (!response.ok || !data.id) return res.status(502).json({ error: data.error?.message || "Could not create vector store." });
    return res.status(200).json({ ok: true, vectorStoreId: data.id, nextStep: "Add this ID to Vercel as SCHOOL_VECTOR_STORE_ID, then redeploy." });
  } catch { return res.status(500).json({ error: "Knowledge base setup failed." }); }
}
