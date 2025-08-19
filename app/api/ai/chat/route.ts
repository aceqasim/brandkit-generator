export const runtime = "edge"; // works great with OpenNext/Cloudflare

const BASE = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`;
const MODEL = "@cf/meta/llama-3.1-8b-instruct"; // fast, cheap, good defaults

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const r = await fetch(`${BASE}/chat/completions`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.CF_API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: MODEL,
                messages: messages ?? [{ role: "user", content: "Say hello!" }],
            }),
        });

        if (!r.ok) {
            const err = await r.text();
            return new Response(JSON.stringify({ error: err }), { status: 500 });
        }

        const data = await r.json();
        return new Response(JSON.stringify(data), {
            headers: { "Content-Type": "application/json" },
        });
    } catch (e: any) {
        return new Response(JSON.stringify({ error: e?.message || "Unknown error" }), { status: 500 });
    }
}
