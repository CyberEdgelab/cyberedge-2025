import React from "react";
import developerImg from "../assets/WhatsApp Image 2025-05-04 at 14.33.37_c22e3b70.jpg"; // Replace with your actual image

const About = () => {
  const styles = {
    page: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "black",
      color: "white",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
    },
    section: {
      marginBottom: "50px",
      textAlign: "center",
      maxWidth: "800px",
    },
    missionTitle: {
      fontSize: "28px",
      marginBottom: "10px",
      color: "#32cd32",
    },
    missionText: {
      fontSize: "18px",
      lineHeight: "1.6",
    },
    heading: {
      fontSize: "26px",
      margin: "40px 0 20px",
      color: "#32cd32",
    },
    profile: {
      textAlign: "center",
      maxWidth: "600px",
      margin: "0 auto",
    },
    profileImg: {
      width: "230px",
      height: "230px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px",
      boxShadow: "0 0 10px #32cd32",
    },
    name: {
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "5px",
    },
    role: {
      fontSize: "14px",
      color: "#ccc",
      marginBottom: "10px",
    },
    description: {
      fontSize: "16px",
      color: "#e0e0e0",
      lineHeight: "1.6",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.section}>
        <h2 style={styles.missionTitle}>– Our Mission –</h2>
        <div style={styles.missionText}>
          Our mission at CyberEdge Labs is to provide immersive and practical
          cybersecurity training that empowers the next generation of cyber
          professionals. We aim to bridge the gap between academic learning and
          real-world threat response by delivering hands-on, scenario-driven
          simulations that mirror today’s most pressing cyber challenges.
          <br />
          <br />
          Through innovative training modules, interactive labs, and realistic
          attack simulations, we strive to cultivate critical thinking, sharpen
          defensive skills, and build confidence in identifying and mitigating
          threats. CyberEdge Labs is committed to making cybersecurity education
          accessible, impactful, and aligned with the evolving demands of the
          digital security landscape.
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>Leadership</h2>
        <div style={styles.profile}>
          <img
            src={developerImg}
            alt="Developer"
            style={styles.profileImg}
          />
          <h3 style={styles.name}>Pasan Manusha</h3>
          <div style={styles.role}>Founder & Developer</div>
          <p style={styles.description}>
            Pasan is a passionate cybersecurity student at the NSBM Green 
            University, specializing in network security, threat analysis, and
            ethical hacking. As the founder and lead developer of CyberEdge
            Labs, he conceptualized the platform as part of his final year
            project to bridge the gap between academic theory and real-world
            cyber defense training. His goal is to create accessible, hands-on
            experiences that simulate real-world cyberattacks — empowering
            learners with critical response skills. He is expected to graduate
            in December 2025.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
