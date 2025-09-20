import { useEffect, useMemo, useState } from "react";
import styles from "./backoffice.module.css";

const API_BASE = import.meta.env.VITE_API_BASE || "";

function buildUrl(path) {
  const b = API_BASE.replace(/\/+$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
}
function resolveImageUrl(image) {
  if (!image) return "/blogs/no-blog.jpg";
  if (/^https?:\/\//i.test(image)) return image;
  return `${API_BASE.replace(/\/+$/, "")}/${image.replace(/^\/+/, "")}`;
}
function fmtDate(d) {
  if (!d) return "";
  try {
    return new Intl.DateTimeFormat("da-DK", { dateStyle: "medium" }).format(
      new Date(d)
    );
  } catch {
    return "";
  }
}

const Backoffice = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [toast, setToast] = useState("");

  const [addTitle, setAddTitle] = useState("");
  const [addTeaser, setAddTeaser] = useState("");
  const [addDesc, setAddDesc] = useState("");
  const [addImageFile, setAddImageFile] = useState(null);
  const [addImageName, setAddImageName] = useState("");

  const [sel, setSel] = useState(null);
  const [upTitle, setUpTitle] = useState("");
  const [upTeaser, setUpTeaser] = useState("");
  const [upDesc, setUpDesc] = useState("");
  const [upImageFile, setUpImageFile] = useState(null);
  const [upImageName, setUpImageName] = useState("");

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        setErr(null);
        setLoading(true);
        const res = await fetch(buildUrl("/blogs"), {
          headers: { Accept: "application/json" },
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const list = Array.isArray(json?.data) ? json.data : [];
        list.sort(
          (a, b) => new Date(b?.created || 0) - new Date(a?.created || 0)
        );
        setRows(list);
      } catch (e) {
        if (e.name !== "AbortError")
          setErr(e.message || "Kunne ikke hente blogs");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  function pickForUpdate(r) {
    setSel(r);
    setUpTitle(r.title || "");
    setUpTeaser(r.teaser || "");
    setUpDesc(r.description || "");
    setUpImageFile(null);
    setUpImageName(r.image || "");
    setTimeout(
      () =>
        document
          .getElementById("update-form")
          ?.scrollIntoView({ behavior: "smooth" }),
      0
    );
  }

  async function createBlog(payload, file) {
    const tryJson = async () => {
      const endpoints = ["/blog", "/blogs"];
      for (const ep of endpoints) {
        const r = await fetch(buildUrl(ep), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (r.ok) return r;
      }
      return new Response(null, { status: 404 });
    };
    if (file) {
      const fd = new FormData();
      Object.entries(payload).forEach(([k, v]) => fd.append(k, v ?? ""));
      fd.append("image", file);
      for (const ep of ["/blog", "/blogs"]) {
        const r = await fetch(buildUrl(ep), { method: "POST", body: fd });
        if (r.ok) return r;
      }
      return tryJson();
    }
    return tryJson();
  }

  async function updateBlog(id, payload, file) {
    const tryJson = async () => {
      for (const ep of [`/blog/${id}`, `/blogs/${id}`]) {
        let r = await fetch(buildUrl(ep), {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (r.ok) return r;
        r = await fetch(buildUrl(ep), {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (r.ok) return r;
      }
      return new Response(null, { status: 404 });
    };
    if (file) {
      const fd = new FormData();
      Object.entries(payload).forEach(([k, v]) => fd.append(k, v ?? ""));
      fd.append("image", file);
      for (const ep of [`/blog/${id}`, `/blogs/${id}`]) {
        let r = await fetch(buildUrl(ep), { method: "PUT", body: fd });
        if (r.ok) return r;
        r = await fetch(buildUrl(ep), { method: "PATCH", body: fd });
        if (r.ok) return r;
      }
      return tryJson();
    }
    return tryJson();
  }

  async function deleteBlog(id) {
    for (const ep of [`/blog/${id}`, `/blogs/${id}`]) {
      const r = await fetch(buildUrl(ep), { method: "DELETE" });
      if (r.ok) return r;
    }
    return new Response(null, { status: 404 });
  }

  async function onAdd(e) {
    e.preventDefault();
    const payload = {
      title: addTitle.trim(),
      teaser: addTeaser.trim(),
      description: addDesc.trim(),
      image: addImageFile ? undefined : addImageName.trim(),
    };
    if (!payload.title) return alert("Title mangler");
    const res = await createBlog(payload, addImageFile);
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      return alert("Kunne ikke oprette blog.\n" + t.slice(0, 300));
    }
    setToast("Blog oprettet");
    setAddTitle("");
    setAddTeaser("");
    setAddDesc("");
    setAddImageFile(null);
    setAddImageName("");
    const data = await res.json().catch(() => ({}));
    const created = data?.data || null;
    setRows((prev) => {
      const next = created ? [created, ...prev] : prev.slice();
      next.sort(
        (a, b) => new Date(b?.created || 0) - new Date(a?.created || 0)
      );
      return next;
    });
  }

  async function onUpdate(e) {
    e.preventDefault();
    if (!sel?._id) return;
    const payload = {
      title: upTitle.trim(),
      teaser: upTeaser.trim(),
      description: upDesc.trim(),
      image: upImageFile ? undefined : upImageName.trim(),
    };
    const res = await updateBlog(sel._id, payload, upImageFile);
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      return alert("Kunne ikke opdatere.\n" + t.slice(0, 300));
    }
    setToast("Blog opdateret");
    setRows((prev) =>
      prev.map((r) =>
        r._id === sel._id
          ? { ...r, ...payload, image: payload.image || r.image }
          : r
      )
    );
  }

  async function onDelete(id) {
    if (!confirm("Slet denne blog?")) return;
    const res = await deleteBlog(id);
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      return alert("Kunne ikke slette.\n" + t.slice(0, 300));
    }
    setToast("Blog slettet");
    setRows((prev) => prev.filter((r) => r._id !== id));
    if (sel?._id === id) setSel(null);
  }

  const tableRows = useMemo(() => rows, [rows]);

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <a href="/" className={styles.back}>
          ← Back to frontend
        </a>
        <h1 className={styles.h1}>Backoffice</h1>
      </header>

      <section>
        <h2 className={styles.h2}>Blogs</h2>
        {loading && <div className={styles.status}>Indlæser…</div>}
        {err && <div className={styles.error}>Fejl: {err}</div>}
        {!loading && !err && (
          <div className={styles.tablewrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>Title</th>
                  <th className={styles.th}>Image</th>
                  <th className={styles.th}>Teaser</th>
                  <th className={styles.th}>Description</th>
                  <th className={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((r) => (
                  <tr key={r._id} className={styles.tr}>
                    <td className={styles.td}>
                      <p className={styles.title}>{r.title}</p>
                      <div className={styles.date}>
                        {fmtDate(r.created)}
                      </div>
                    </td>
                    <td className={styles.td}>
                      <img
                        className={styles.thumb}
                        src={resolveImageUrl(r.image)}
                        alt={r.title}
                        loading="lazy"
                      />
                    </td>
                    <td className={`${styles.td} ${styles.ellipsis}`}>
                      {r.teaser}
                    </td>
                    <td className={`${styles.td} ${styles.ellipsis}`}>
                      {r.description}
                    </td>
                    <td className={styles.td}>
                      <div className={styles.actions}>
                        <button
                          className={styles.btn}
                          onClick={() => pickForUpdate(r)}
                        >
                          Update
                        </button>
                        <button
                          className={`${styles.btn} ${styles.btndanger}`}
                          onClick={() => onDelete(r._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {tableRows.length === 0 && (
                  <tr>
                    <td className={styles.empty} colSpan={5}>
                      Ingen blogs endnu.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className={styles.formsgrid}>
        <section className={styles.card}>
          <h3 className={styles.h3}>Add blog</h3>
          <form onSubmit={onAdd}>
            <label className={styles.label}>Title</label>
            <input
              className={styles.input}
              value={addTitle}
              onChange={(e) => setAddTitle(e.target.value)}
              placeholder="Enter title"
            />

            <label className={styles.label}>Image</label>
            <input
              className={styles.input}
              type="file"
              accept="image/*"
              onChange={(e) => setAddImageFile(e.target.files?.[0] || null)}
            />
            <div className={styles.help}>eller indtast filnavn / URL:</div>
            <input
              className={styles.input}
              placeholder="photoshoot.png eller https://…"
              value={addImageName}
              onChange={(e) => setAddImageName(e.target.value)}
            />

            <label className={styles.label}>Teaser</label>
            <textarea
              className={styles.textarea}
              rows={3}
              value={addTeaser}
              onChange={(e) => setAddTeaser(e.target.value)}
              placeholder="Enter teaser"
            />

            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              rows={10}
              value={addDesc}
              onChange={(e) => setAddDesc(e.target.value)}
              placeholder="Enter description"
            />

            <button
              className={`${styles.btn} ${styles.btnBlock}`}
              type="submit"
            >
              Add new blog
            </button>
          </form>
        </section>

        <section id="update-form" className={styles.card}>
          <h3 className={styles.h3}>Update blog</h3>
          {!sel ? (
            <div className={styles.muted}>
              Vælg “Update” på en blog i listen for oven.
            </div>
          ) : (
            <form onSubmit={onUpdate}>
              <label className={styles.label}>Title</label>
              <input
                className={styles.input}
                value={upTitle}
                onChange={(e) => setUpTitle(e.target.value)}
              />

              <label className={styles.label}>Image</label>
              <div className={styles.imagerow}>
                <input
                  className={styles.input}
                  value={upImageName}
                  onChange={(e) => setUpImageName(e.target.value)}
                />
                <img
                  className={styles.preview}
                  src={resolveImageUrl(
                    upImageFile ? URL.createObjectURL(upImageFile) : upImageName
                  )}
                  alt="preview"
                />
              </div>
              <input
                className={styles.input}
                type="file"
                accept="image/*"
                onChange={(e) => setUpImageFile(e.target.files?.[0] || null)}
              />

              <label className={styles.label}>Teaser</label>
              <textarea
                className={styles.textarea}
                rows={3}
                value={upTeaser}
                onChange={(e) => setUpTeaser(e.target.value)}
              />

              <label className={styles.label}>Description</label>
              <textarea
                className={styles.textarea}
                rows={12}
                value={upDesc}
                onChange={(e) => setUpDesc(e.target.value)}
              />

              <button
                className={`${styles.btn} ${styles.btnblock}`}
                type="submit"
              >
                Update blog
              </button>
            </form>
          )}
        </section>
      </div>

      {toast && (
        <div className={styles.toast} onAnimationEnd={() => setToast("")}>
          {toast}
        </div>
      )}
    </div>
  );
}

export default Backoffice;