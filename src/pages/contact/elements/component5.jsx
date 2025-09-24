
import React from 'react'
import styles from "./component5.module.scss"
import image from "../../../assets/contact_info1.png"
import img from "../../../assets/contact_info2.png"
import im from "../../../assets/contact_info3.png"
import whatsapp from "../../../assets/about2_aboutus_box1.png"

function Component3() {
  return (
    <div className={styles.main}>
      <h4>Company Details</h4>

      {/* ✅ Company Name at top */}
      <div className={styles.companyName}>
        <h2>Pengwin Tech Solutions</h2>
        <p>Rajahmundry, Andhra Pradesh, India</p>
      </div>

      {/* ✅ Cards Grid */}
      <div className={styles.cardsWrapper}>
        <div className={styles.card}>
          <img src={image} alt="address"/>
          <h3>Address</h3> 
          <p>
            303, Mohana Block, Chandrika Vilasini Apartments, <br/>
            Srirampuram, Rajahmundry – 533296 <br/>
            Andhra Pradesh, India
          </p>
        </div>

        <div className={styles.card}>
          <img src={img} alt="phone"/>
          <h3>Phone Number</h3>
          <p>+91 94933 23547</p>
        </div>

        <div className={styles.card}>
          <img src={im} alt="email"/>
          <h3>Email</h3>
          <p>info@pengwintech.com</p>
        </div>

        <div className={styles.card}>
          <img src={whatsapp} alt="whatsapp"/>
          <h3>Whatsapp</h3>
          <p>+91 94933 23547</p>
        </div>
      </div>
    </div>
  )
}

export default Component3

