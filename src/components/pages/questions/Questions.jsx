// src/pages/Questions.jsx
import { useEffect, useState } from "react";
import styles from "../questions/questions.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

const API_BASE = import.meta.env.VITE_API_BASE || "";

const Questions = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        setErr(null);
        const base = API_BASE.replace(/\/+$/, "");
        const res = await fetch(`${base}/faqs`, {
          headers: { Accept: "application/json" },
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const list = Array.isArray(json?.data) ? json.data : [];
        list.sort(
          (a, b) => new Date(b?.created || 0) - new Date(a?.created || 0)
        );
        setFaqs(list);
      } catch (e) {
        if (e.name !== "AbortError")
          setErr(e.message || "Kunne ikke hente FAQ.");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  return (
    <div className={styles.questions}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetop}>
        <h1 className={styles.pageheader}>FAQ</h1>
        <div className={styles.pagelocation}>
          <p className={styles.pageneutral}>Forside</p>
          <p className={styles.pageneutral}>/</p>
          <p className={styles.pageactive}>FAQ</p>
        </div>
      </div>

      <div className={styles.faq}>
        <div className={styles.faqtop}>
          <h1 className={styles.fheader1}>OFTE STILLEDE SPØRGSMÅL</h1>
          <h1 className={styles.fheader2}>
            DE MEST ALMINDELIGE SPØRGSMÅL, VI FÅR
          </h1>
          <p className={styles.toptext}>
            Her finder du svar på de spørgsmål, vi oftest bliver stillet om
            vores processor, tjenester og produktioner. Har du brug for
            yderligere information? Tøv ikke med at kontakte os!
          </p>
        </div>

        {/* DROPDOWN / ACCORDION */}
        <div className={styles.dropdown}>
          {loading && <div className={styles.status}>Indlæser…</div>}
          {err && <div className={styles.error}>Fejl: {err}</div>}

          {!loading && !err && faqs.length === 0 && (
            <div className={styles.status}>Ingen spørgsmål fundet.</div>
          )}

          {!loading &&
            !err &&
            faqs.map((f, i) => {
              const id = f._id ?? i;
              const question = f.question || f.title || "Uden titel";
              const answer = f.answer || f.description || "";
              const isHtml =
                typeof answer === "string" && answer.trim().startsWith("<");

              return (
                <details key={id} className={styles.item}>
                  <summary className={styles.trigger}>
                    <span className={styles.q}>{question}</span>
                    <FontAwesomeIcon className={styles.icon} icon={faArrowUp} />
                  </summary>
                  <div className={styles.panel}>
                    {isHtml ? (
                      <div
                        className={styles.content}
                        dangerouslySetInnerHTML={{ __html: answer }}
                      />
                    ) : (
                      <p className={`${styles.content} ${styles.multiline}`}>
                        {answer}
                      </p>
                    )}
                  </div>
                </details>
              );
            })}
        </div>
      </div>
    </div>
  );
}

export default Questions;