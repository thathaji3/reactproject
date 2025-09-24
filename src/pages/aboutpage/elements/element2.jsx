import styles from "./element2.module.scss";
import React from 'react';
import image from "../../../assets/mark4.jpg";

function Element2() {
  const points = [
    "We started locally, but our solutions now serve global clients",
    "1 Year of innovative growth as a startup",
    "22+ Years of leadership experience in Sales & Business Strategy",
    "Expertise across Front-End, Back-End, Cloud, and AI/ML",
    "Rapid adoption of any new technology for client success",
    "Agile, customer-focused, and scalable solutions"
  ];

  return (
    <div className={styles.main}>
      <div className={styles.sub1}>
        <img src={image} alt="thathaji"/>
      </div>
      <div className={styles.sub}>  
        <h4>Why Choose Us</h4>
        <ul className={styles.list}>
          {points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>   
    </div>
  )
}

export default Element2;
