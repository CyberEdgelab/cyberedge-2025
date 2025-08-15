import React, { useRef } from "react";
import "./Features.css";
import { FaBolt, FaCubes, FaGlobe, FaUserShield } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      delay: i * 0.2, // stagger based on index
    },
  }),
};

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      className="features-container"
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <motion.h2 className="features-title" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
        Powerful Features
      </motion.h2>

      <motion.p className="features-subtitle" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}>
        Everything you need to build exceptional cybersecurity training experiences.
      </motion.p>

      <div className="features-grid">
        {[
          {
            icon: <FaBolt size={25} />,
            title: "Lightning Fast",
            desc: "Optimized for speed and performance across all devices and platforms.",
          },
          {
            icon: <FaCubes size={25}  />,
            title: "Modular Design",
            desc: "Flexible components that adapt to your specific cybersecurity training needs.",
          },
          {
            icon: <FaGlobe size={25}  />,
            title: "Global Reach",
            desc: "Connect with cybersecurity professionals worldwide with our distributed simulation network.",
          },
          {
            icon: <FaUserShield  size={25} />,
            title: "Security Focused",
            desc: "Built with cybersecurity best practices for realistic, safe simulations.",
          },
        ].map((feature, i) => (
          <motion.div
            className="feature-card"
            key={i}
            custom={i}
            variants={cardVariants}
          >
            <div className="icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Features;
