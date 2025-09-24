import React from 'react';
import image from "../../../assets/visionnn.jpg";
import styles from "./element3.module.scss";

function Element3() {
  return (
    <div className={styles.main}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h4>Our Vision</h4>
          <p>
            To become a <strong>globally recognized technology partner</strong>, transforming businesses with secure, scalable, and intelligent digital platforms that empower growth in the modern digital economy.  
            To simplify technology adoption for businesses by building <strong>future-ready products</strong> powered by AI, Cloud, Blockchain, and IoT — enabling innovation, efficiency, and global competitiveness.  
            Pengwin Technologies started as a <strong>local initiative</strong> with a small but passionate team. Within just one year, our commitment to excellence and ability to embrace any technology helped us deliver solutions that transcended borders. Today, our work is not just confined to local markets; it resonates globally, proving that innovation knows no boundaries.
          </p>
        </div>
        <div className={styles.image}>
          <img src={image} alt="thathaji" />
        </div>
      </div>
    </div>
  );
}

export default Element3;
