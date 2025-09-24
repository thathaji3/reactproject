import React from "react";
import styles from "./component4.module.scss";
import { FaUserTie, FaClock, FaChartBar } from "react-icons/fa";

function Component4() {
  return (
    <div className={styles.wrapper}>
      {/* Left Side - Cards */}
      <div className={styles.left}>
        <div className={styles.card}>
          <FaUserTie className={styles.icon} />
          <div>
            <h3>Best Industry Experts</h3>
            <p>We listen first. Your ideas matter—our job is to bring them to life.</p>
          </div>
        </div>

        <div className={styles.card}>
          <FaClock className={styles.icon} />
          <div>
            <h3>Fast & Effective Solutions</h3>
            <p>We’re hands-on. No fluff, just solid development from start to finish.</p>
          </div>
        </div>

        <div className={styles.card}>
          <FaChartBar className={styles.icon} />
          <div>
            <h3>Business Valuation</h3>
            <p>We care. Long-term partnerships are our thing.</p>
          </div>
        </div>
      </div>

      {/* Right Side - Content */}
      <div className={styles.right}>
        <h5>WHY CHOOSE US</h5>
        <h2>Get to know about our self?</h2>
        <p>
          We set high personal and company standards, and then consistently try to
          exceed them. We believe in Collaboration in working towards the common goal
          with our Clients and Partners.
        </p>

        <ul>
          <li>Why PengWIN tech?</li>
          <li>We have the Winning attitude</li>
          <li> Customer is our Partner</li>
          <li>Team work and Creativity</li>
          <li> Delivering Quality</li>
        </ul>

        <button>Read More</button>
      </div>
    </div>
  );
}
export default Component4;
