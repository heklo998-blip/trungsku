const VALID_TYPES = {
  sku: "file_sku",
  price: "file_price"
};
const MAX_KV_BYTES = 25 * 1024 * 1024; // Giới hạn 25 MB/file của Cloudflare KV

export async function onRequestGet({ params, env }) {
  if (!env.SKU_KV) {
    return new Response("Chưa gắn KV binding SKU_KV", { status: 500 });
  }
  const key = VALID_TYPES[params.type];
  if (!key) return new Response("Loại file không hợp lệ", { status: 400 });

  const stream = await env.SKU_KV.get(key, { type: "stream" });
  if (!stream) return new Response("Chưa có dữ liệu trên server", { status: 404 });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequestPut({ request, params, env }) {
  if (!env.SKU_KV) {
    return Response.json({ error: "Chưa gắn KV binding SKU_KV" }, { status: 500 });
  }
  const key = VALID_TYPES[params.type];
  if (!key) return Response.json({ error: "Loại file không hợp lệ" }, { status: 400 });

  const pin = request.headers.get("X-Admin-Key") || "";
  if (!env.ADMIN_KEY || pin !== env.ADMIN_KEY) {
    return Response.json({ error: "Sai mã quản trị (ADMIN_KEY)" }, { status: 401 });
  }

  const rawName = request.headers.get("X-File-Name") || (params.type + ".xlsx");
  let fileName = rawName;
  try { fileName = decodeURIComponent(rawName); } catch (e) {}

  const buffer = await request.arrayBuffer();
  if (!buffer.byteLength) {
    return Response.json({ error: "File rỗng" }, { status: 400 });
  }
  if (buffer.byteLength > MAX_KV_BYTES) {
    return Response.json({ error: "File vượt quá 25 MB (giới hạn KV miễn phí)" }, { status: 413 });
  }

  await env.SKU_KV.put(key, buffer);

  const meta = (await env.SKU_KV.get("meta", { type: "json" })) || { sku: null, price: null };
  const updatedAt = Date.now();
  meta[params.type] = { fileName, updatedAt, size: buffer.byteLength };
  await env.SKU_KV.put("meta", JSON.stringify(meta));

  return Response.json({ ok: true, meta: meta[params.type] });
}
