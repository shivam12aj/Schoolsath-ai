import type { VercelRequest, VercelResponse } from "@vercel/node";

function authorized(req: VercelRequest) {
  const token = req.headers.authorization?.replace(/^Bearer\\s+/i, "");
  return Boolean(process.env.SVCORE_ADMIN_TOKEN && token && token === process.env.SVCORE_ADMIN_TOKEN);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  if (!authorized(req)) return res.status(401).json({ error: "Unauthorized admin request." });
  if (!process.env.OPENAI_API_KEY || !process.env.SVCORE_VECTOR_STORE_ID) return res.status(503).json({ error: "Configure OPENAI_API_KEY and SVCORE_VECTOR_STORE_ID first." });
  const { fileName, mimeType, base64 } = req.body ?? {};
  if (typeof fileName !== "string" || typeof base64 !== "string" || base64.length > 12_000_000) return res.status(400).json({ error: "Invalid file. Maximum encoded size is 12 MB." });
  const allowed = ["application/pdf", "text/plain", "text/markdown", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
  if (!allowed.includes(mimeType)) return res.status(400).json({ error: "Supported formats: PDF, TXT, Markdown, DOCX and XLSX." });
  try {
    const bytes = Buffer.from(base64, "base64");
    const form = new FormData();
    form.append("purpose", "assistants");
    form.append("file", new Blob([bytes], { type: mimeType }), fileName);
    const created = await fetch("https://api.openai.com/v1/files", { method: "POST", headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }, body: form });
    const file = await created.json() as { id?: string; error?: { message?: string } };
    if (!created.ok || !file.id) return res.status(502).json({ error: file.error?.message || "File upload failed." });
    const attached = await fetch(`https://api.openai.com/v1/vector_stores/${process.env.SVCORE_VECTOR_STORE_ID}/files`, {
      method: "POST", headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json", "OpenAI-Beta": "assistants=v2" },
      body: JSON.stringify({ file_id: file.id })
    });
    const result = await attached.json() as { id?: string; status?: string; error?: { message?: string } };
    if (!attached.ok) return res.status(502).json({ error: result.error?.message || "Could not add file to the SVCORE AI knowledge base.", fileId: file.id });
    return res.status(200).json({ ok: true, fileId: file.id, status: result.status || "processing", message: "File accepted. Wait until indexing is complete before relying on answers." });
  } catch {
    return res.status(500).json({ error: "Upload service failed." });
  }
}
