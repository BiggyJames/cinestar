import { useState } from "react";
import styles from "../navigation/navigation.module.css";
import { NavLink } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsStaggered } from "@fortawesome/free-solid-svg-icons";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className={styles.navigation}>

        {/* BURGER NAVIGATION */}
      <div className={styles.burgermenu}>
        <img className={styles.logo} src="/images/logo.png" alt="Logo" />
        <button className={styles.burgerbtn} onClick={toggleMenu}>
          <FontAwesomeIcon
            className={styles.burgericon}
            icon={faBarsStaggered}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className={styles.mobilemenu}>
          <div className={styles.burgerlinks}>
            <NavLink className={styles.navlink} to="/">
              <p className={styles.mobilelink}>FORSIDE</p>
            </NavLink>
            <NavLink className={styles.navlink} to="/blog">
              <p className={styles.mobilelink}>BLOG</p>
            </NavLink>
            <NavLink className={styles.navlink} to="/faq">
              <p className={styles.mobilelink}>FAQ</p>
            </NavLink>
            <NavLink className={styles.navlink} to="/kontakt">
              <p className={styles.mobilelink}>KONTAKT</p>
            </NavLink>
          </div>
          <button onClick={toggleMenu} className={styles.burgerclosebtn}>
            <FontAwesomeIcon className={styles.burgericon} icon={faXmark} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Navigation;
