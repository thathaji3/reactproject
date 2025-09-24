
import React, { useState } from "react";
import emailjs from "emailjs-com";
import styles from "./component5.module.scss";

function Component5() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    whatsapp: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const SERVICE_ID = "service_6hn4euc"; // Your Service ID
    const TEMPLATE_ID = "template_t4x41kx"; // Your Template ID
    const PUBLIC_KEY = "2kp6qPbH-GId5vsLx"; // Your Public Key

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          alert("Thank you! We will contact you soon.");
          setFormData({ name: "", phone: "", email: "", message: "", whatsapp: "" });
        },
        (err) => {
          console.log("FAILED...", err);
          alert("Oops! Something went wrong. Please try again.");
        }
      );
  };

  return (
    <div className={styles.formContainer}>
      <h4 className={styles.formSubtitle}>GET IN TOUCH</h4>
      <h1 className={styles.formTitle}>Get a Free Consultation Now</h1>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="whatsapp"
          placeholder="WhatsApp Number"
          value={formData.whatsapp}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
        ></textarea>
        <button type="submit" className={styles.submitBtn}>
          Send Now
        </button>
      </form>
    </div>
  );
}

export default Component5;


