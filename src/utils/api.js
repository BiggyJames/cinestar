import { API_BASE } from "./config";

function buildUrl(path) {
  const b = API_BASE.replace(/\/+$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
}

export async function getBlogs(signal) {
  const res = await fetch(buildUrl("/blogs"), {
    headers: { Accept: "application/json" },
    signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

export async function getBlogById(id, signal) {
  const tryEndpoints = [`/blogs/${id}`, `/blog/${id}`];
  for (const ep of tryEndpoints) {
    const res = await fetch(buildUrl(ep), {
      headers: { Accept: "application/json" },
      signal,
    });
    if (res.ok) {
      const json = await res.json();
      const item = json?.data ?? json;
      if (item && item._id) return item;
    } else if (res.status === 404) {
      continue;
    } else {
      const text = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status} @ ${ep}\n${text.slice(0, 200)}`);
    }
  }

  const all = await getBlogs(signal);
  return all.find((b) => String(b._id) === String(id)) || null;
}

export function resolveImageUrl(image) {
  if (!image) return "/blogs/no-blog.jpg";
  if (image.startsWith("http")) return image;
  return `${API_BASE.replace(/\/+$/, "")}/${image.replace(/^\/+/, "")}`;
}