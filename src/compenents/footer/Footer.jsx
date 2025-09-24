
import React from 'react'
import image from "../../assets/peng.jpg"
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa"
import styles from './footer.module.scss'

function Footer() {
  return (
    <div className={styles.main} >
      
      {/* Logo Section */}
      <div className={styles.img}>
        <img src={image} alt="pengwin" className={styles.image} />
      </div>

      {/* Info Columns */}
      <div className={styles.mmm}>
        <div>
          <h3>Our Location</h3>
          <ul>
            <li>Chandrika vilasini, Mohana Block, Rajahmundry-533296</li>
            <li>infotech@pengwin.com</li>
            <li>+91 94933 23547</li>
          </ul>
        </div>

        <div>
          <h3>Fullstack Development</h3>
          <ul>
            <li>Apps</li>
            <li>Web Application</li>
            <li>Development</li>
            <li>Support & Maintenance</li>
            <li>Industries</li>
          </ul>
        </div>

        <div>
          <h3>Middleware Integration</h3>
          <ul>
            <li>IBM API Connect</li>
            <li>IBM DataPower</li>
            <li>IBM App Connect Enterprise (ACE)</li>
            <li>IBM Aspera</li>
            <li>IBM Cloud Pak for Integration (CP4I)</li>
            <li>IBM MQ</li>
          </ul>
        </div>
      </div>

      {/* Social Links */}
      <div className={styles.sub4}>
        <h3>Get in touch</h3>
        <div className={styles.lll}>
          <a
            href={`https://wa.me/919493323547?text=${encodeURIComponent(
              "Hello! I Saw Your Pengwin Website I would like to know more about your company services."
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp style={{ color: "green", height: "25px", width: "25px" }} />
          </a>

          <a
            href="https://www.linkedin.com/company/pengwintech/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin style={{ color: "blue", height: "25px", width: "25px" }} />
          </a>

          <a
            href="https://www.instagram.com/pengwintech?igsh=NnR3cjVnN3l3NHNw"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram style={{ color: "red", height: "25px", width: "25px" }} />
          </a>

          <a
            href="https://www.facebook.com/people/Pengwin-Tech-Solutions/61574496058132/"
            target="_blank"
            rel="noreferrer"
          >
            <FaFacebook style={{ color: "blue", height: "25px", width: "25px" }} />
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.foo}>
        <span>© 2025 Pengwin Tech Solutions. Empowering innovation. All rights reserved.</span>
      </div>
    </div>
  )
}

export default Footer


































