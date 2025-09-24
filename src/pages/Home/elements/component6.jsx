import React from 'react'
import image from "../../../assets/mark31.jpg.png"
import Component5 from './component5'
import styles from "./component6.module.scss"

function Component6() {
  return (
    <div className={styles.cn}>
      <div className={styles.imag}>
        <img src={image} alt="thathaji" />
      </div>
      <div className={styles.cmp}>
        <Component5 />
      </div>
    </div>
  )
}

export default Component6


