import React from 'react';
import styles from "./service1.module.scss"

function Service1() {
  const services = [
    {
      icon: "⚙️", 
      title: "Digital transformation",
      description: "Seamlessly engage your customers the digital way, we help you with improving efficiency, customer experience and innovation.",
      highlighted: true,
    },
    {
      icon: "💻",
      title: "MiddleWare Integrations",
      description: `Middleware is software that enables one or more kinds of communication or connectivity between applications or components in a distributed network, essentially creating "software glow" that binds different systems together.`,
    },
    {
      icon: "🎧",
      title: "Software consulting services",
      description: "We provide expert guidance to help businesses/Startups plan, develop, and optimize software solutions.",
    },
    {
      icon: "🔍",
      title: "Staff Augmentation",
      description: "You need skilled professionals on a temporary basis, we have the pool to serve you. Our resources are well equipped and ready.",
    },
    {
      icon: "📡",
      title: "IoT Solutions and services",
      description: "We are paving path for the connected future - one stop shop for your IoT needs.",
    },
    {
      icon: "💻",
      title: "No Code/Low Code implementations",
      description: "Building team in low code platforms for quick delivery services.",
    },
  ];

  return (
    <div className={styles["card-container"]}>
      {services.map((service, index) => (
        <div
          key={index}
          className={`${styles.card} ${service.highlighted ? styles.highlighted : ""}`}
        >
          <div className={styles.icon}>{service.icon}</div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Service1;


