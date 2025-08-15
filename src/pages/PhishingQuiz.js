import React, { useState } from 'react';

const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Correct answers based on your quiz (use option letters)
  const correctAnswers = {
    q1: 'C',
    q2: 'B',
    q3: 'C',
    q4: 'C',
    q5: 'B',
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
    question: { marginBottom: '25px' },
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
      <h2>Phishing Attack Quiz</h2>

      {/* Question 1 */}
      <div style={styles.question}>
        <p>1. What is the primary goal of a phishing attack?</p>
        <label>
          <input
            type="radio"
            name="q1"
            value="A"
            onChange={() => handleChange('q1', 'A')}
          />
          To entertain users
        </label><br />
        <label>
          <input
            type="radio"
            name="q1"
            value="B"
            onChange={() => handleChange('q1', 'B')}
          />
          To improve internet speed
        </label><br />
        <label>
          <input
            type="radio"
            name="q1"
            value="C"
            onChange={() => handleChange('q1', 'C')}
          />
          To steal sensitive information
        </label><br />
        <label>
          <input
            type="radio"
            name="q1"
            value="D"
            onChange={() => handleChange('q1', 'D')}
          />
          To update software automatically
        </label>

        {submitted && (
          <div style={answers.q1 === correctAnswers.q1 ? styles.correct : styles.incorrect}>
            {answers.q1 === correctAnswers.q1 ? '✅ Correct' : '❌ Incorrect'}
          </div>
        )}
      </div>

      {/* Question 2 */}
      <div style={styles.question}>
        <p>2. Which method is commonly used in phishing attacks?</p>
        <label>
          <input
            type="radio"
            name="q2"
            value="A"
            onChange={() => handleChange('q2', 'A')}
          />
          Sending legitimate emails from known contacts
        </label><br />
        <label>
          <input
            type="radio"
            name="q2"
            value="B"
            onChange={() => handleChange('q2', 'B')}
          />
          Sending fraudulent emails that appear trustworthy
        </label><br />
        <label>
          <input
            type="radio"
            name="q2"
            value="C"
            onChange={() => handleChange('q2', 'C')}
          />
          Making phone calls to verify user identity
        </label><br />
        <label>
          <input
            type="radio"
            name="q2"
            value="D"
            onChange={() => handleChange('q2', 'D')}
          />
          Installing antivirus software remotely
        </label>

        {submitted && (
          <div style={answers.q2 === correctAnswers.q2 ? styles.correct : styles.incorrect}>
            {answers.q2 === correctAnswers.q2 ? '✅ Correct' : '❌ Incorrect'}
          </div>
        )}
      </div>

      {/* Question 3 */}
      <div style={styles.question}>
        <p>3. How can you identify a potential phishing email?</p>
        <label>
          <input
            type="radio"
            name="q3"
            value="A"
            onChange={() => handleChange('q3', 'A')}
          />
          It has perfect grammar and spelling
        </label><br />
        <label>
          <input
            type="radio"
            name="q3"
            value="B"
            onChange={() => handleChange('q3', 'B')}
          />
          It comes from a known and verified email address
        </label><br />
        <label>
          <input
            type="radio"
            name="q3"
            value="C"
            onChange={() => handleChange('q3', 'C')}
          />
          It contains urgent requests and suspicious links
        </label><br />
        <label>
          <input
            type="radio"
            name="q3"
            value="D"
            onChange={() => handleChange('q3', 'D')}
          />
          It offers free software updates
        </label>

        {submitted && (
          <div style={answers.q3 === correctAnswers.q3 ? styles.correct : styles.incorrect}>
            {answers.q3 === correctAnswers.q3 ? '✅ Correct' : '❌ Incorrect'}
          </div>
        )}
      </div>

      {/* Question 4 */}
      <div style={styles.question}>
        <p>4. What should you do if you suspect an email is a phishing attempt?</p>
        <label>
          <input
            type="radio"
            name="q4"
            value="A"
            onChange={() => handleChange('q4', 'A')}
          />
          Click on the link to verify its authenticity
        </label><br />
        <label>
          <input
            type="radio"
            name="q4"
            value="B"
            onChange={() => handleChange('q4', 'B')}
          />
          Forward it to your friends for their opinion
        </label><br />
        <label>
          <input
            type="radio"
            name="q4"
            value="C"
            onChange={() => handleChange('q4', 'C')}
          />
          Delete the email or report it to your IT department
        </label><br />
        <label>
          <input
            type="radio"
            name="q4"
            value="D"
            onChange={() => handleChange('q4', 'D')}
          />
          Reply to the sender asking for more information
        </label>

        {submitted && (
          <div style={answers.q4 === correctAnswers.q4 ? styles.correct : styles.incorrect}>
            {answers.q4 === correctAnswers.q4 ? '✅ Correct' : '❌ Incorrect'}
          </div>
        )}
      </div>

      {/* Question 5 */}
      <div style={styles.question}>
        <p>5. Why are phishing attacks considered a form of social engineering?</p>
        <label>
          <input
            type="radio"
            name="q5"
            value="A"
            onChange={() => handleChange('q5', 'A')}
          />
          They involve physical manipulation of devices
        </label><br />
        <label>
          <input
            type="radio"
            name="q5"
            value="B"
            onChange={() => handleChange('q5', 'B')}
          />
          They rely on human interaction and deception
        </label><br />
        <label>
          <input
            type="radio"
            name="q5"
            value="C"
            onChange={() => handleChange('q5', 'C')}
          />
          They use advanced coding techniques
        </label><br />
        <label>
          <input
            type="radio"
            name="q5"
            value="D"
            onChange={() => handleChange('q5', 'D')}
          />
          They require social media accounts to function
        </label>

        {submitted && (
          <div style={answers.q5 === correctAnswers.q5 ? styles.correct : styles.incorrect}>
            {answers.q5 === correctAnswers.q5 ? '✅ Correct' : '❌ Incorrect'}
          </div>
        )}
      </div>

      <button style={styles.button} onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Quiz;
