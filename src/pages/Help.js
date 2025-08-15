import React from 'react';
import WireframeShape from '../components/WireframeShape';

const Help = () => {
  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      backgroundColor: '#000',
      color: '#fff',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
    }}>
      <WireframeShape />

      <div style={{
        position: 'relative',
        zIndex: 1,
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        padding: '40px',
        maxWidth: '600px',
        width: '100%',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '1rem',
          color: '#32cd32',
          textAlign: 'center',
        }}>
          Need Help?
        </h1>
        <p style={{
          fontSize: '1.1rem',
          lineHeight: '1.6',
          textAlign: 'center',
          color: '#ddd',
        }}>
          Welcome to CyberEdge Labs — your hub for real-world cybersecurity simulations.
          Whether you're new to our platform or a returning defender, we're here to support your journey in mastering cyber threats.
        </p>

        <div style={{
          marginTop: '2rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          flexWrap: 'wrap',
        }}>
          <button style={buttonStyle}>Getting Started</button>
          <button style={buttonStyle}>FAQs</button>
          <button style={buttonStyle}>Contact Support</button>
        </div>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '1rem',
  backgroundColor: '#32cd32',
  color: '#000',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

export default Help;
