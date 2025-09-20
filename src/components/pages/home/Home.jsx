import styles from "../home/home.module.css";
import { useState, useEffect } from "react";
import LatestBlog from "../../latestblog/Latestblog";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilm } from "@fortawesome/free-solid-svg-icons";
import { faPhotoFilm } from "@fortawesome/free-solid-svg-icons";
import { faVideo } from "@fortawesome/free-solid-svg-icons";
import { faMusic } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const [current, setCurrent] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [navn, setNavn] = useState("");

  const slides = [
    "/images/daughter_mom.jpg",
    "/images/into_your_heart.jpg",
    "/images/school_life.jpg",
  ];

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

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
    <div className={styles.home}>
      {/* COVER */}
      <div className={styles.cover}>
        <img className={styles.coverimg} src="/images/studio.jpg" alt="" />
        <div className={styles.covercontent}>
          <h1 className={styles.coverheader1}>CINESTAR STUDIO</h1>
          <h1 className={styles.coverheader2}>FILM & TV</h1>
          <h1 className={styles.coverheader3}>PRODUKTION</h1>
          <p className={styles.covertext}>
            Vi skaber levende fortællinger, der fanger dit publikum. Fra idé til
            færdigt produkt leverer vi professionelle film- og tv- løsninger,
            der gør din historie uforglemmelig.
          </p>
        </div>
        <div className={styles.awards}>
          <img
            className={styles.award}
            src="/images/awards/award1.png"
            alt=""
          />
          <img
            className={styles.award}
            src="/images/awards/award2.png"
            alt=""
          />
          <img
            className={styles.award}
            src="/images/awards/award3.png"
            alt=""
          />
        </div>
      </div>
      {/* END OF COVER */}

      {/* VALUE SECTION */}
      <div className={styles.valuesection}>
        <div className={styles.valuetop}>
          <h1 className={styles.vheader1}>CINESTAR STUDIO</h1>
          <h1 className={styles.vheader2}>
            HAR DU EN IDÉ TIL DIT NÆSTE PROJEKT?
          </h1>
          <p className={styles.vtext}>
            Lad os omsætte dine visioner til levende billeder, der fanger dit
            publikum. Hos os får du en professionel, kreativ proces fra
            idéudvikling til færdig produktion.
          </p>
        </div>

        <div className={styles.videosection}>
          <video className={styles.video} controls>
            <source src="/video/video1.mp4" type="video/mp4" />
          </video>
          <p className={styles.vidtext}>
            TØV IKKE MED AT VÆLGE CINESTAR TIL DIT NÆSTE FILM-PROJEKT
          </p>
        </div>

        <p className={styles.vtext1}>
          Hos Cinestar kombinerer vi vores passion for historefortælling med et
          skarpt øje for detaljen. Med moderne udstyr og et erfarent team sikrer
          vi, at din produktion løfter sig fra skitse til strålende slutresultat
          - hver gang.
        </p>
        <div className={styles.numbersection}>
          <p className={styles.nheader}>250+</p>
          <p className={styles.ntext}>FILM PRODUKTION</p>
        </div>
        <div className={styles.numbersection}>
          <p className={styles.nheader}>78+</p>
          <p className={styles.ntext}>MUSIK VIDEO</p>
        </div>
      </div>
      {/* END OF VALUE SECTION */}

      {/* PORTFOLIO */}
      <div className={styles.portfolio}>
        <div className={styles.porttop}>
          <h1 className={styles.pheader1}>PORTFOLIO</h1>
          <h1 className={styles.pheader2}>UDVALGTE</h1>
          <h1 className={styles.pheader2}>PROJEKTER</h1>
        </div>

        <div className={styles.slider}>
          <button onClick={prevSlide} className={styles.arrow}>
            ❮
          </button>

          <div
            className={styles.slidesection}
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((img, index) => (
              <div
                key={index}
                className={`${styles.slide} ${
                  index === current ? styles.active : ""
                }`}
              >
                <img src={img} alt={`Slide ${index + 1}`} />
              </div>
            ))}
          </div>

          <button onClick={nextSlide} className={styles.arrow}>
            ❯
          </button>
        </div>

        <div className={styles.slidetext}>
          <p className={styles.stext}>
            Her præsenterer vi et udvalg af de produktioner, vi er stolte af at
            have skabt.
          </p>
          <p className={styles.stext}>
            Hvert projekt fortæller sin unikke historie og illustrerer vores
            ambition om at levere høj kvalitet, originalitet og visuel
            gennemslagskraft.
          </p>
          <p className={styles.stext}>
            Gå på opdagelse, og lad dig inspirere af vores arbejde.
          </p>
        </div>
      </div>
      {/* END OF PORTFOLIO */}

      {/* SERVICE */}
      <div className={styles.service}>
        <div className={styles.servtop}>
          <h1 className={styles.servheader1}>SERVICE</h1>
          <h1 className={styles.servheader2}>HVILKEN SERVICE TILBYDER VI?</h1>
        </div>

        <div className={styles.servsection}>
          <div className={styles.left}>
            <FontAwesomeIcon className={styles.sicon} icon={faFilm} />
          </div>
          <div className={styles.right}>
            <h1 className={styles.servsechead}>FILM PRODUKTION</h1>
            <p className={styles.servtext}>
              Vi skaber professionelle filmproduktioner, der formidler dit
              budskab klart, engagerende og visuelt overbevisende.
            </p>
          </div>
        </div>

        <div className={styles.servsection}>
          <div className={styles.left}>
            <FontAwesomeIcon className={styles.sicon} icon={faPhotoFilm} />
          </div>
          <div className={styles.right}>
            <h1 className={styles.servsechead}>EN KREATIV RETNING</h1>
            <p className={styles.servtext}>
              Vi sikrer en kreativ retning, der løfter dit projekt fra
              almindeligt til uforglemmeligt.
            </p>
          </div>
        </div>

        <div className={styles.servsection}>
          <div className={styles.left}>
            <FontAwesomeIcon className={styles.sicon} icon={faVideo} />
          </div>
          <div className={styles.right}>
            <h1 className={styles.servsechead}>TV PRODUKTION</h1>
            <p className={styles.servtext}>
              Vi leverer komplette løsninger inden for formatudvikling,
              optagelse og redigering.
            </p>
          </div>
        </div>

        <div className={styles.servsection}>
          <div className={styles.left}>
            <FontAwesomeIcon className={styles.sicon} icon={faMusic} />
          </div>
          <div className={styles.right}>
            <h1 className={styles.servsechead}>MUSIK VIDEO</h1>
            <p className={styles.servtext}>
              Lad din musik træde frem i et visuelt univers, der forstærker din
              lyd og dit budskab.
            </p>
          </div>
        </div>
      </div>
      {/* END OF SERVICE */}

      {/* HISTORIE */}
      <div className={styles.historie}>
        <div className={styles.htop}>
          <h1 className={styles.hisheader1}>HISTORIEN</h1>
          <h1 className={styles.hisheader2}>HISTORIEN BAG CINESTAR</h1>
          <p className={styles.htext}>
            Cinestar blev grundlagt med en passion for at fortælle historier,
            der fanger og bevæger sit publikum. Virksomheden begyndte som en
            lille uafhængig film- og tv-produktionsenhed med et klart fokus på
            originalt og visuelt engagerede indhold.
          </p>
        </div>

        <div className={styles.ceo}>
          <h1 className={styles.cheader1}>DYAS KARDINAL</h1>
          <h1 className={styles.cheader2}>CEO AF CINESTAR</h1>
          <img className={styles.cimg} src="/images/filming.jpg" alt="" />
        </div>
      </div>
      {/* END OF HISTORIE */}

      {/* REVIEWS */}
      <div className={styles.reviews}>
        <div className={styles.rtop}>
          <h1 className={styles.rheader1}>UDTALELSER</h1>
          <h1 className={styles.rheader2}>
            HVAD SIGER VORES SAMARBEJDSPARTNERE OM OS?
          </h1>
        </div>
        <p className={styles.rtext}>
          "Cinestar er en fantastisk samarbejdspartner, der formår at kombinere
          kreativitet med professionalisme. Deres evne til at skabe unikke og
          engagerende produktioner er imponerende, og resultatet taler altid for
          sig selv."
        </p>

        <div className={styles.reviewsection}></div>
      </div>
      {/* END OF REVIEWS */}

      {/* KONTAKT */}
      <div className={styles.kontakt}>
        <div className={styles.ktop}>
          <h1 className={styles.kheader1}>KONTAKT</h1>
          <h1 className={styles.kheader2}>BOOK EN SAMTALE MED OS</h1>
          <p className={styles.ktext}>
            Har du spørgsmål eller ønsker du at vide mere om, hvordan vi kan
            hjælpe…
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

          {/* FORMULAR */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              name="navn"
              placeholder="Navn"
              type="text"
              required
            />
            <input
              className={styles.input}
              name="subject"
              placeholder="Emne"
              type="text"
              required
            />
            <textarea
              className={styles.textarea}
              name="message"
              placeholder="Besked"
              required
            />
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

      {/* BLOG */}
      <div className={styles.blog}>
        <div className={styles.btop}>
          <h1 className={styles.bheader1}>BLOG</h1>
          <h1 className={styles.bheader2}>VORES SENESTE BLOG</h1>
          <p className={styles.btext}>
            Hold dig opdateret med de seneste nyheder, indblik og historier fra
            Cinestar. Vi deler inspiration, tips og bag kulisserne fra vores
            spændende projekter og produktioner.
          </p>
        </div>

        <div className={styles.latestblog}>
          <LatestBlog />
        </div>
      </div>
      {/* END OF BLOG */}
    </div>
  );
};

export default Home;
