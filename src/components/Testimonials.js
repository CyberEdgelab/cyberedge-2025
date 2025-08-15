import React, { useRef } from "react";
import "./Testimonials.css";
import { FaQuoteLeft } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "CyberEdge Labs gave our team hands-on experience against real-world cyber threats. Our incident response skills have improved dramatically.",
    name: "Emily Carter",
    role: "Chief Information Security Officer (CISO)",
  },
  {
    quote:
      "Thanks to CyberEdge Labs' training simulations, our employees are now far better prepared to recognize and respond to phishing attacks.",
    name: "Daniel Kim",
    role: "Cybersecurity Awareness Lead",
  },
  {
    quote:
      "The realistic DDoS and ransomware exercises provided by CyberEdge Labs helped our IT department strengthen our defensive strategies.",
    name: "Priya Singh",
    role: "Network Security Engineer",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      className="testimonials-container"
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <motion.h2
        className="testimonials-title"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Trusted by Cybersecurity Professionals
      </motion.h2>

      <motion.p
        className="testimonials-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        Real results from real training experiences
      </motion.p>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={i}
            className="testimonial-card"
            custom={i}
            variants={cardVariants}
          >
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial-text">
              <em>{testimonial.quote}</em>
            </p>
            <h4 className="testimonial-name">{testimonial.name}</h4>
            <p className="testimonial-role">{testimonial.role}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Testimonials;
