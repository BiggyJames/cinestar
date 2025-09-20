import styles from "./latestblog.module.css";
import { useEffect, useState } from "react";
import { getBlogs } from "../../utils/api";

const LatestBlog = ({ className }) => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const list = await getBlogs(ctrl.signal);
        const latest =
          list
            .filter(Boolean)
            .sort(
              (a, b) =>
                new Date(b?.created || 0).getTime() -
                new Date(a?.created || 0).getTime()
            )[0] || null;
        setBlog(latest);
      } catch (e) {
        if (e.name !== "AbortError")
          setError(e.message || "Kunne ikke hente blogs");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  if (loading) return <div className={className}>Henter seneste blog…</div>;
  if (error) return <div className={className}>Fejl: {error}</div>;
  if (!blog) return <div className={className}>Ingen blogs fundet.</div>;

  const apiBase =
    (import.meta && import.meta.env && import.meta.env.VITE_API_BASE) ||
    process.env.REACT_APP_API_BASE ||
    "";

  const imageUrl = blog.image
    ? blog.image.startsWith("http")
      ? blog.image
      : `${apiBase.replace(/\/+$/, "")}/${blog.image.replace(/^\/+/, "")}`
    : "/blogs/no-blog.jpg";

  const date =
    blog.created &&
    new Intl.DateTimeFormat("da-DK", { dateStyle: "long" }).format(
      new Date(blog.created)
    );

  return (
    <article className={styles.blogcontainer}>
      <a className={styles.a} href={`/blog/${blog._id}`}>
        <div>
          <img
            className={styles.blogimg}
            src={imageUrl}
            alt={blog.title}
            loading="lazy"
          />
        </div>
        <h3 className={styles.title}>{blog.title}</h3>
        <p className={styles.text}>{blog.teaser}</p>
        {date && <p className={styles.date}>Oprettet d. {date}</p>}
      </a>
    </article>
  );
}

export default LatestBlog;
