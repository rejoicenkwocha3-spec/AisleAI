import "server-only";
export const hasGemini = () => !!process.env.GEMINI_API_KEY;
/** Calls Gemini and returns parsed JSON. Throws on failure so callers can fall back. */
export async function geminiJson<T>(prompt: string, schemaHint: string): Promise<T> {
  const key = process.env.GEMINI_API_KEY; if (!key) throw new Error("no_gemini");
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: `${prompt}\n\nReturn ONLY valid JSON matching: ${schemaHint}` }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
    signal: AbortSignal.timeout(25000),
  });
  if (!r.ok) throw new Error(`gemini_${r.status}`);
  const j = await r.json();
  return JSON.parse(j?.candidates?.[0]?.content?.parts?.[0]?.text ?? "null") as T;
}
