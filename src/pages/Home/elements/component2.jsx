
import React from 'react'
import image from "../../../assets/mark8.jpg"
import { useNavigate } from 'react-router-dom'
import styles from "./component2.module.scss"

function Component2() {
  const navigate = useNavigate()
  const change = () => {
    navigate("/services")
  }
  return (
    <div className={styles.container}>
      <div className={styles.cmp2}>
        <img src={image} alt="thathaji" />
      </div>
      <div className={styles.cmp3}>
        <h1>Our Mission</h1>
        <h6>Bring your business out of the proverbial stone age</h6>
        <h3>
        At PengWIN, our Mission is to empower businesses to grow and thrive
        through innovative, cutting-edge software solutions. We are committed
        to delivering exceptional implementation services that drive
        efficiency, unlock potential, and transform the way our clients
        operate in a rapidly evolving digital landscape.
        </h3>
        <button onClick={change}>Read More</button>
      </div>
    </div>
  )
}

export default Component2


