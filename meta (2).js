export async function onRequestGet({ env }) {
  if (!env.SKU_KV) {
    return Response.json({ error: "Chưa gắn KV binding SKU_KV" }, { status: 500 });
  }
  const meta = await env.SKU_KV.get("meta", { type: "json" });
  return Response.json(meta || { sku: null, price: null }, {
    headers: { "Cache-Control": "no-store" }
  });
}
