import React from 'react';

const ComingSoon = () => {
  const styles = {
    body: {
      margin: 0,
      padding: 0,
      backgroundColor: '#3a3a3aff',
      fontFamily: 'Segoe UI, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      color: 'white',
      textAlign: 'center',
    },
    container: {
      maxWidth: '600px',
    },
    heading: {
      fontSize: '3rem',
      marginBottom: '10px',
      color: '#72ff72ff',
      animation: 'bounce 1s infinite', // 👈 Apply the animation
    },
    paragraph: {
      fontSize: '1.2rem',
      marginBottom: '20px',
      color: '#ccc',
    },
    button: {
      backgroundColor: '#000000ff',
      color: 'white',
      padding: '12px 24px',
      border: '2px solid #65ff65ff', 
      borderRadius: '20px',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: '0.3s',
    },
    buttonHover: {
      backgroundColor: '#e65c00',
    }
  };

  const handleReadDoc = () => {
    window.open('simulation-guide.pdf', '_blank');
  };

  return (
    <>
      {/* Add keyframes in a <style> block */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }
        `}
      </style>

      <div style={styles.body}>
        <div style={styles.container}>
          <h1 style={styles.heading}>🚧 Coming Soon</h1>
          <p style={styles.paragraph}>Our cybersecurity simulation training platform is under development.</p>
          <p style={styles.paragraph}>
            📄 <strong>Read this document</strong> to understand how the simulation works:
          </p>
          <button style={styles.button} onClick={handleReadDoc}>
            Read the Documentation
          </button>
        </div>
      </div>
    </>
  );
};

export default ComingSoon;
