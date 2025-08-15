import React, { useState } from 'react';

const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 'q1',
      text: 'What is a Denial of Service (DoS) attack?',
      options: {
        A: 'An attack that steals sensitive data',
        B: 'An attack that makes a service unavailable to users',
        C: 'An attack that installs malware on a system',
        D: 'An attack that encrypts files for ransom',
      },
      correct: 'B',
    },
    {
      id: 'q2',
      text: 'Which of the following best describes a Distributed Denial of Service (DDoS) attack?',
      options: {
        A: 'Attack from a single source',
        B: 'Attack from multiple sources simultaneously',
        C: 'Attack using phishing emails',
        D: 'Attack through malware installation',
      },
      correct: 'B',
    },
    {
      id: 'q3',
      text: 'What is the main goal of a DoS attack?',
      options: {
        A: 'To gain unauthorized access',
        B: 'To overload a system or network to make it unavailable',
        C: 'To steal user credentials',
        D: 'To delete files on the server',
      },
      correct: 'B',
    },
    {
      id: 'q4',
      text: 'Which of the following is a common method used in DoS attacks?',
      options: {
        A: 'SQL Injection',
        B: 'Buffer Overflow',
        C: 'Flooding the network with excessive traffic',
        D: 'Man-in-the-middle attack',
      },
      correct: 'C',
    },
    {
      id: 'q5',
      text: 'Which tool is commonly associated with launching DoS or DDoS attacks?',
      options: {
        A: 'Wireshark',
        B: 'LOIC (Low Orbit Ion Cannon)',
        C: 'Metasploit',
        D: 'Nmap',
      },
      correct: 'B',
    },
    {
      id: 'q6',
      text: 'What is a SYN flood attack?',
      options: {
        A: 'An attack that floods a server with SYN requests to exhaust resources',
        B: 'An attack that intercepts SYN packets',
        C: 'An attack that deletes SYN packets',
        D: 'An attack that sends malware through SYN packets',
      },
      correct: 'A',
    },
    {
      id: 'q7',
      text: 'Which of the following is a common defense mechanism against DoS attacks?',
      options: {
        A: 'Firewalls and rate limiting',
        B: 'Password complexity',
        C: 'Encryption of data',
        D: 'Using VPNs',
      },
      correct: 'A',
    },
    {
      id: 'q8',
      text: 'What does “botnet” refer to in the context of DDoS attacks?',
      options: {
        A: 'A network of infected computers controlled by an attacker',
        B: 'A type of firewall',
        C: 'An antivirus software',
        D: 'A password cracking tool',
      },
      correct: 'A',
    },
    {
      id: 'q9',
      text: 'Which of the following is NOT a type of DoS attack?',
      options: {
        A: 'Ping of Death',
        B: 'Smurf Attack',
        C: 'Phishing Attack',
        D: 'UDP Flood',
      },
      correct: 'C',
    },
    {
      id: 'q10',
      text: 'Why are DDoS attacks more dangerous than DoS attacks?',
      options: {
        A: 'Because they involve more data encryption',
        B: 'Because they use multiple attacking systems making them harder to stop',
        C: 'Because they steal passwords',
        D: 'Because they only target wireless networks',
      },
      correct: 'B',
    },
  ];

  const handleChange = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const styles = {
    container: { padding: '20px', fontFamily: 'Arial' },
    question: { marginBottom: '20px' },
    correct: { color: 'green', fontWeight: 'bold' },
    incorrect: { color: 'red', fontWeight: 'bold' },
    button: {
      padding: '10px 20px',
    backgroundColor: '#32cd32', // Indigo-600 (Tailwind reference)
    color: '#FFFFFF',
    fontSize: '16px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
    },
  };

  return (
    <div style={styles.container}>
      <h2>Denial of Service (DoS) Quiz</h2>

      {questions.map((q, index) => (
        <div key={q.id} style={styles.question}>
          <p>{index + 1}. {q.text}</p>
          {Object.entries(q.options).map(([key, value]) => (
            <label key={key}>
              <input
                type="radio"
                name={q.id}
                value={key}
                onChange={() => handleChange(q.id, key)}
              />
              {value}
              <br />
            </label>
          ))}
          {submitted && (
            <div style={answers[q.id] === q.correct ? styles.correct : styles.incorrect}>
              {answers[q.id] === q.correct
                ? '✅ Correct'
                : `❌ Incorrect (Correct: ${q.correct})`}
            </div>
          )}
        </div>
      ))}

      <button style={styles.button} onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Quiz;
