
import React from 'react';
import image from "../../../assets/peng.jpg";
import styles from "./element1.module.scss";

function Element1() {
  return (
    <div className={styles.main}>
      <div className={styles.sub}>
        <h1>What We Do</h1>
        <div className={styles.text}>
          <h3>
            We build <b>end-to-end software ecosystems</b> that power businesses to scale efficiently:
            <br /><br />
            🌐 <b>Front-End Development:</b> React.js, Next.js, Angular, Vue.js for engaging web apps  
            <br />
            ⚙️ <b>Back-End Development:</b> Node.js, Python (Django, FastAPI), Java Spring Boot, .NET Core  
            <br />
            📱 <b>Mobile Apps:</b> React Native, Flutter, Kotlin, Swift for seamless mobile experiences  
            <br />
            🗄️ <b>Databases:</b> PostgreSQL, MySQL, MongoDB, Firebase for robust data management  
            <br />
            ☁️ <b>DevOps & Cloud:</b> Docker, Kubernetes, AWS, Azure, GCP for global-scale deployments  
            <br /><br />
            🚀 <b>Advanced Technologies:</b>  
            - Artificial Intelligence & Machine Learning (AI/ML)  
            - Blockchain & Web3 solutions  
            - Internet of Things (IoT)  
            - Cybersecurity with Zero-Trust architectures  
          </h3>
        </div>
        <button>Explore More</button>
      </div>

      <div className={styles.sub1}>
        <img src={image} alt="pengwin" />
      </div>
    </div>
  );
}

export default Element1;
