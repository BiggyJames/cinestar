import styles from "../kontakt/kontakt.module.css";
import { useState, useEffect } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Kontakt = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [navn, setNavn] = useState("");

  useEffect(() => {
    if (!showConfirm) return;
    const onKey = (e) => e.key === "Escape" && setShowConfirm(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [showConfirm]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const value = (fd.get("navn") || fd.get("name") || "").toString().trim();
    setNavn(value);
    setShowConfirm(true);
    e.currentTarget.reset();
  };
  return (
    <div className={styles.kontakt}>
      {/* PAGE TOPPER */}
      <div className={styles.pagetop}>
        <h1 className={styles.pageheader}>KONTAKT</h1>
        <div className={styles.pagelocation}>
          <p className={styles.pageneutral}>Forside</p>
          <p className={styles.pageneutral}>/</p>
          <p className={styles.pageactive}>KONTAKT</p>
        </div>
      </div>
      {/* END OF PAGE TOPPER */}

      {/* KONTAKT */}
      <div className={styles.kontaktcontainer}>
        <div className={styles.ktop}>
          <h1 className={styles.kheader1}>KONTAKT</h1>
          <h1 className={styles.kheader2}>BOOK EN SAMTALE MED OS</h1>
          <p className={styles.ktext}>
            Har du spørgsmål eller ønsker du at vide mere om, hvordan vi kan
            hjælpe med dit næste projekt? Udfyld formularen, og vi kontakter dig
            hurtigst muligt. Vi ser frem til samarbejde med dig!
          </p>
        </div>

        <div className={styles.kformular}>
          <div className={styles.kontaktinfo}>
            <div className={styles.infosection}>
              <FontAwesomeIcon className={styles.infoicon} icon={faPhone} />
              <p className={styles.infotext}>+45 12 34 56 78</p>
            </div>
            <div className={styles.infosection}>
              <FontAwesomeIcon
                className={styles.infoicon}
                icon={faLocationDot}
              />
              <p className={styles.infotext}>Fotovej 66, 8456 Cineby</p>
            </div>
            <div className={styles.infosection}>
              <FontAwesomeIcon className={styles.infoicon} icon={faEnvelope} />
              <p className={styles.infotext}>cinestar@production.dk</p>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input className={styles.input} name="navn" placeholder="Navn" type="text" />
            <input className={styles.input} placeholder="Emne" type="text" />
            <textarea
              className={styles.textarea}
              placeholder="Besked"
              name=""
              id=""
            ></textarea>
            <div className={styles.submitsection}>
              <button className={styles.submitbtn} type="submit">
                Send Besked
              </button>
            </div>
          </form>
        </div>

        {/* BEKRÆFTELSE */}
        {showConfirm && (
          <div
            className={styles.confirmoverlay}
            role="dialog"
            aria-modal="true"
          >
            <div
              className={styles.confirmbox}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className={styles.confirmtitle}>
                Tak for din besked {navn ? ` ${navn}` : ""}!
              </h2>
              <p className={styles.confirmtext}>
                Vi bestræber os på at kontakte dig via din email indenfor 24
                timer.
              </p>
              <button
                className={styles.confirmclose}
                type="button"
                onClick={() => setShowConfirm(false)}
              >
                Luk
              </button>
            </div>
          </div>
        )}
      </div>
      {/* END OF KONTAKT */}
    </div>
  );
};

export default Kontakt;
