import styles from "../footer/footer.module.css"

const Footer = () => {
    return (
      <div className={styles.footer}>
        {/* TOP */}
        <div className={styles.footertop}>
          <h1 className={styles.header}>HAR DU EN IDÉ I TANKERNE?</h1>
          <h1 className={styles.header}>LAD OS STARTE DIT PROJEKT SAMMEN</h1>
        </div>

        {/* INFO */}
        <div className={styles.info}>
          <p className={styles.infotext}>Cinestar Studio</p>
          <p className={styles.infotext}>+123-456-789</p>
          <p className={styles.infotext}>hello@awesomesite.com</p>
        </div>

        {/* LINKS */}
        <div className={styles.links}>
          <div className={styles.linksection}>
            <li className={styles.li}>
              <a className={styles.a} href="">
                FACEBOOK
              </a>
            </li>
            <li className={styles.li}>
              <a className={styles.a} href="">
                TWITTER
              </a>
            </li>
          </div>
          <div className={styles.linksection}>
            <li className={styles.li}>
              <a className={styles.a} href="">
                LINKEDIN
              </a>
            </li>
            <li className={styles.li}>
              <a className={styles.a} href="">
                INSTAGRAM
              </a>
            </li>
          </div>
          <div className={styles.linksection}>
            <li className={styles.li}>
              <a className={styles.a} href="">
                YOUTUBE
              </a>
            </li>
          </div>
        </div>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <img className={styles.logo} src="/images/logo.png" alt="" />
          <div className={styles.copyright}>
            <p className={styles.copytext}>
              COPYRIGHT 202 @ CINESTAR | POWERED BY ROMETHEM E STUDIO
            </p>
          </div>
        </div>
      </div>
    );
}

export default Footer;