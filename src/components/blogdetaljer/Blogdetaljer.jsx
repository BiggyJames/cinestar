import styles from "../blogdetaljer/blogdetaljer.module.css";
import { useParams } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { getBlogById, getBlogs, resolveImageUrl } from "../../utils/api";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        setLoading(true);
        setErr(null);

        const item = await getBlogById(id, ctrl.signal);
        if (!item) {
          setErr("Nyheden blev ikke fundet.");
          setBlog(null);
          return;
        }
        setBlog(item);

        // Hent liste og vælg 3 relaterede (andre end den aktuelle, sorteret nyeste)
        const list = await getBlogs(ctrl.signal);
        const rel = list
          .filter((b) => b?._id !== item._id)
          .sort((a, b) => new Date(b?.created || 0) - new Date(a?.created || 0))
          .slice(0, 3);
      } catch (e) {
        if (e.name !== "AbortError") setErr(e.message || "Noget gik galt.");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, [id]);

  const date = useMemo(() => {
    if (!blog?.created) return "";
    try {
      return new Intl.DateTimeFormat("da-DK", { dateStyle: "long" }).format(
        new Date(blog.created)
      );
    } catch {
      return "";
    }
  }, [blog]);

  if (loading) return <div style={{ padding: 24 }}>Indlæser nyhed…</div>;
  if (err)
    return <div style={{ padding: 24, color: "crimson" }}>Fejl: {err}</div>;
  if (!blog) return <div style={{ padding: 24 }}>Nyheden findes ikke.</div>;

  const img = resolveImageUrl(blog.image);

  return (
    <div className={styles.blog}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetop}>
        <h1 className={styles.pageheader}>BLOG ARKIV</h1>
        <div className={styles.pagelocation}>
          <p className={styles.pageneutral}>Forside</p>
          <p className={styles.pageneutral}>/</p>
          <p className={styles.pageneutral}>BLOG ARKIV</p>
          <p className={styles.pageneutral}>/</p>
          <p className={styles.pageactive}>BLOG</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}

      <div className={styles.blogcontainer}>
        <img className={styles.img} src={img} loading="eager" />

        <div className={styles.blogcontent}>
          <h1 className={styles.title}>{blog.title}</h1>
          {date && <p className={styles.date}>Oprettet d. {date}</p>}
          <p className={styles.blogtext}>{blog.description}</p>
        </div>
      </div>
    </div>
  );
}
