import React, { useState } from 'react';

const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const correctAnswers = {
    q1: 'B', // Phishing
    q2: 'C', // DDoS
    q3: 'B', // Ransomware definition
    q4: 'B', // Ransomware delivery
    q5: 'C', // Ransomware motive
    q6: 'B', // Protection against ransomware
    q7: 'B', // Paying ransom
  };

  const handleChange = (question, value) => {
    setAnswers((prev) => ({
      ...prev,
      [question]: value,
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
      <h2>Ransomware Quiz</h2>

      {/* Q1 */}
      <div style={styles.question}>
        <p>1. What is phishing?</p>
        <label><input type="radio" name="q1" value="A" onChange={() => handleChange('q1', 'A')} /> Fake antivirus software</label><br />
        <label><input type="radio" name="q1" value="B" onChange={() => handleChange('q1', 'B')} /> Fraudulent messages to steal info</label><br />
        <label><input type="radio" name="q1" value="C" onChange={() => handleChange('q1', 'C')} /> Tracking employee productivity</label>
        {submitted && <div style={answers.q1 === correctAnswers.q1 ? styles.correct : styles.incorrect}>{answers.q1 === correctAnswers.q1 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q1})`}</div>}
      </div>

      {/* Q2 */}
      <div style={styles.question}>
        <p>2. What is a DDoS attack?</p>
        <label><input type="radio" name="q2" value="A" onChange={() => handleChange('q2', 'A')} /> A way to create stronger passwords</label><br />
        <label><input type="radio" name="q2" value="B" onChange={() => handleChange('q2', 'B')} /> A backup system for servers</label><br />
        <label><input type="radio" name="q2" value="C" onChange={() => handleChange('q2', 'C')} /> Overwhelming a system with traffic</label>
        {submitted && <div style={answers.q2 === correctAnswers.q2 ? styles.correct : styles.incorrect}>{answers.q2 === correctAnswers.q2 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q2})`}</div>}
      </div>

      {/* Q3 */}
      <div style={styles.question}>
        <p>3. What is ransomware?</p>
        <label><input type="radio" name="q3" value="A" onChange={() => handleChange('q3', 'A')} /> A type of antivirus software</label><br />
        <label><input type="radio" name="q3" value="B" onChange={() => handleChange('q3', 'B')} /> A malicious software that encrypts data and demands payment</label><br />
        <label><input type="radio" name="q3" value="C" onChange={() => handleChange('q3', 'C')} /> A tool used for system optimization</label><br />
        <label><input type="radio" name="q3" value="D" onChange={() => handleChange('q3', 'D')} /> A software update from trusted vendors</label>
        {submitted && <div style={answers.q3 === correctAnswers.q3 ? styles.correct : styles.incorrect}>{answers.q3 === correctAnswers.q3 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q3})`}</div>}
      </div>

      {/* Q4 */}
      <div style={styles.question}>
        <p>4. Which is a common method for ransomware to infiltrate systems?</p>
        <label><input type="radio" name="q4" value="A" onChange={() => handleChange('q4', 'A')} /> Installing software from official app stores</label><br />
        <label><input type="radio" name="q4" value="B" onChange={() => handleChange('q4', 'B')} /> Clicking on malicious email attachments or links</label><br />
        <label><input type="radio" name="q4" value="C" onChange={() => handleChange('q4', 'C')} /> Regular system updates</label><br />
        <label><input type="radio" name="q4" value="D" onChange={() => handleChange('q4', 'D')} /> Using strong, unique passwords</label>
        {submitted && <div style={answers.q4 === correctAnswers.q4 ? styles.correct : styles.incorrect}>{answers.q4 === correctAnswers.q4 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q4})`}</div>}
      </div>

      {/* Q5 */}
      <div style={styles.question}>
        <p>5. What is the primary motive behind ransomware attacks?</p>
        <label><input type="radio" name="q5" value="A" onChange={() => handleChange('q5', 'A')} /> To test system vulnerabilities</label><br />
        <label><input type="radio" name="q5" value="B" onChange={() => handleChange('q5', 'B')} /> To educate users about cybersecurity</label><br />
        <label><input type="radio" name="q5" value="C" onChange={() => handleChange('q5', 'C')} /> To extort money from victims</label><br />
        <label><input type="radio" name="q5" value="D" onChange={() => handleChange('q5', 'D')} /> To improve software performance</label>
        {submitted && <div style={answers.q5 === correctAnswers.q5 ? styles.correct : styles.incorrect}>{answers.q5 === correctAnswers.q5 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q5})`}</div>}
      </div>

      {/* Q6 */}
      <div style={styles.question}>
        <p>6. How can individuals protect themselves against ransomware?</p>
        <label><input type="radio" name="q6" value="A" onChange={() => handleChange('q6', 'A')} /> By ignoring software updates</label><br />
        <label><input type="radio" name="q6" value="B" onChange={() => handleChange('q6', 'B')} /> By backing up data and updating systems</label><br />
        <label><input type="radio" name="q6" value="C" onChange={() => handleChange('q6', 'C')} /> By sharing passwords with friends</label><br />
        <label><input type="radio" name="q6" value="D" onChange={() => handleChange('q6', 'D')} /> By disabling antivirus software</label>
        {submitted && <div style={answers.q6 === correctAnswers.q6 ? styles.correct : styles.incorrect}>{answers.q6 === correctAnswers.q6 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q6})`}</div>}
      </div>

      {/* Q7 */}
      <div style={styles.question}>
        <p>7. Should you pay the ransom if infected with ransomware?</p>
        <label><input type="radio" name="q7" value="A" onChange={() => handleChange('q7', 'A')} /> Yes, to quickly regain access</label><br />
        <label><input type="radio" name="q7" value="B" onChange={() => handleChange('q7', 'B')} /> No, it encourages crime and doesn’t guarantee recovery</label><br />
        <label><input type="radio" name="q7" value="C" onChange={() => handleChange('q7', 'C')} /> Only if it’s affordable</label><br />
        <label><input type="radio" name="q7" value="D" onChange={() => handleChange('q7', 'D')} /> Yes, if the attacker gives a discount</label>
        {submitted && <div style={answers.q7 === correctAnswers.q7 ? styles.correct : styles.incorrect}>{answers.q7 === correctAnswers.q7 ? '✅ Correct' : `❌ Incorrect (Correct: ${correctAnswers.q7})`}</div>}
      </div>

      <button style={styles.button} onClick={handleSubmit}>Submit </button>
    </div>
  );
};

export default Quiz;
