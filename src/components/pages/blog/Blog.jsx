// src/pages/Blog.jsx
import { useEffect, useState } from "react";
import styles from "../blog/blog.module.css";

const API_BASE = import.meta.env.VITE_API_BASE || "";

function resolveImageUrl(image) {
  if (!image) return "/blogs/no-blog.jpg";
  if (image.startsWith("http")) return image;
  return `${API_BASE.replace(/\/+$/, "")}/${image.replace(/^\/+/, "")}`;
}

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        setErr(null);
        const res = await fetch(`${API_BASE.replace(/\/+$/, "")}/blogs`, {
          headers: { Accept: "application/json" },
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const list = Array.isArray(json?.data) ? json.data : [];
        list.sort(
          (a, b) =>
            new Date(b?.created || 0).getTime() -
            new Date(a?.created || 0).getTime()
        );
        setBlogs(list);
      } catch (e) {
        if (e.name !== "AbortError")
          setErr(e.message || "Kunne ikke hente blogs");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  return (
    <div className={styles.blog}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetop}>
        <h1 className={styles.pageheader}>BLOG ARKIV</h1>
        <div className={styles.pagelocation}>
          <p className={styles.pageneutral}>Forside</p>
          <p className={styles.pageneutral}>/</p>
          <p className={styles.pageactive}>BLOG ARKIV</p>
        </div>
      </div>

      {/* BLOG AREA */}
      <div className={styles.blogarea}>
        {loading && <div>Indlæser…</div>}
        {err && <div>Fejl: {err}</div>}

        {!loading && !err && blogs.length === 0 && (
          <div>Ingen blogs fundet.</div>
        )}

        {!loading && !err && blogs.length > 0 && (
          <div className={styles.blogcontainer}>
            {blogs.map((b) => {
              const img = resolveImageUrl(b.image);
              const date = b.created
                ? new Intl.DateTimeFormat("da-DK", {
                    dateStyle: "medium",
                  }).format(new Date(b.created))
                : "";
              return (
                <div className={styles.blogpost}>
                  <a key={b._id} href={`/blog/${b._id}`}>
                    <img
                      className={styles.blogimg}
                      src={img}
                      alt={b.title}
                      loading="lazy"
                    />
                    <div className={styles.blogcontent}>
                      <h3 className={styles.title}>{b.title}</h3>
                      {b.teaser && <p className={styles.teaser}>{b.teaser}</p>}
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* END OF BLOG AREA */}
    </div>
  );
}
