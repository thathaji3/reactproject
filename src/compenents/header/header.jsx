
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
  FaBars,
  FaXmark
} from "react-icons/fa6";
import image from "../../assets/pengg.jpg";
import styles from "./header.module.scss";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.pageWrapper}>
      <nav className={styles.nav}>
        {/* Logo */}
        <div className={styles.logoContainer}>
          <img src={image} alt="pengwin" className={styles.logo} />
        </div>

        {/* Hamburger Menu Icon */}
        <div className={styles.hamburgerMenu} onClick={toggleMenu}>
          {menuOpen ? <FaXmark /> : <FaBars />}
        </div>

        {/* Links + Social */}
        <div className={`${styles.linksContainer} ${menuOpen ? styles.active : ''}`}>
          <ul className={styles.navList}>
            <li><Link to="/" onClick={closeMenu}><h3>Home</h3></Link></li>
            <li><Link to="/about" onClick={closeMenu}><h3>About</h3></Link></li>
            <li><Link to="/contact" onClick={closeMenu}><h3>Contact</h3></Link></li>
            <li><Link to="/services" onClick={closeMenu}><h3>Services</h3></Link></li>
          </ul>

          <div className={styles.socialContainer}>
            <a href="https://www.instagram.com/pengwintech?igsh=NnR3cjVnN3l3NHNw" target="_blank" rel="noreferrer">
              <FaInstagram className={styles.instagram} />
            </a>
            <a href="https://www.linkedin.com/company/pengwintech/" target="_blank" rel="noreferrer">
              <FaLinkedin className={styles.linkedin} />
            </a>
            <a href="https://www.facebook.com/people/Pengwin-Tech-Solutions/61574496058132/" target="_blank" rel="noreferrer">
              <FaFacebook className={styles.facebook} />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer">
              <FaTwitter className={styles.twitter} />
            </a>
            <a
              href={`https://wa.me/919493323547?text=${encodeURIComponent("Hello! I Saw Your Pengwin Website I would like to know more about your company services.")}`}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp className={styles.whatsapp} />
            </a>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {menuOpen && <div className={styles.overlay} onClick={closeMenu}></div>}
    </div>
  );
}

export default Header;


