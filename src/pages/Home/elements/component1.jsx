
import image from "../../../assets/mark4.jpg";
import { useNavigate } from 'react-router-dom';
import styles from "./component1.module.scss";
function Component1() {
const navigate=useNavigate()
const change=()=>{
  navigate("/about")
}
  return (
    <div className={styles.main} data-aos="fade-right">
        <div className={styles.sub}>  
        <h1>Digital Transformation</h1>
        <h1>Middleware Integrations</h1>
        <h1>Software Consulting</h1>
        <h1>cloud Services</h1>
        <button className={styles.btn} onClick={change}>Discover more</button>
        </div>
        <div className={styles.sub1}>
        <img src={image} alter="pengwin"/>
        </div>
    </div>
  )
}
export default Component1;