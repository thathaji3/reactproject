import React from 'react';
import image from "../../../assets/mark9.jpg";
import styles from "./component3.module.scss";
import { useNavigate } from 'react-router-dom';

function Component3() {
  const navigate = useNavigate();
  const change = () => navigate("/services");

  return (
<div className={styles.main}>
  <div className={styles.content}>
    {/* Text Section */}
    <div className={styles.text}>
      <h1>Our Vision</h1>
      <div className={styles.card}>
        As PengWINs, we are driven by a commitment to innovation and a passion for excellence.
        Our solutions are designed not only to meet the demands of today but to anticipate the
        needs of tomorrow. Through forward-thinking technology, meticulous execution, and a
        relentless pursuit of quality, we help businesses achieve meaningful, lasting success.
        Penguin is redefining the future of intelligent computing. With a commitment to scalable,
        fault-tolerant infrastructure and cutting-edge AI optimization, Pengwin empowers enterprises
        to build robust ecosystems that adapt and evolve. Our flagship platform, ICE ClusterWare™,
        delivers hardware-agnostic orchestration, predictive automation, and multi-tenancy support
        enabling seamless deployment of AI workloads from cloud to edge. Whether you're managing
        billions of GPU runtime hours or deploying real-time inferencing at the point of customer
        interaction, PengWin intelligent software and resilient systems ensure peak performance,
        operational efficiency, and cost-effectiveness. We don’t just build infrastructure—we engineer
        intelligent environments for tomorrow’s AI breakthroughs.
      </div>
      <button className={styles.bt} onClick={change}>More Info</button>
    </div>

    {/* Image Section */}
    <div className={styles.image}>
      <img src={image} alt="thathaji" />
    </div>
  </div>
</div> 
  );
}

export default Component3;


 




