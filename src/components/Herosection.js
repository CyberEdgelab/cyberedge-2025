import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./HeroSection.css";
import Button from "./button";
<style>
@import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');
</style>

const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="hero-container">
     
        <motion.div
          ref={ref}
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="vertical-line"></div>
          <div className="horizontal-line1"></div>
          <motion.h1 className="hero-heading">
            Master Cyber Defense.<br />Simulate. Learn. Conquer.
          </motion.h1>
<div className="horizontal-line2"></div>

          <motion.p
            className="hero-subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            Experience real-world cyberattacks in a safe environment.<br />
            Simulate ransomware, phishing, DDoS, malware, and more.<br />
            Build your skills. Strengthen your defenses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <Button label="Start Your Training" />
          </motion.div>
        </motion.div>
      </div>
   
  );
};

export default HeroSection;
