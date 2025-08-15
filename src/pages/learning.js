import React, { useState, useEffect, useRef } from "react";
import "./Learning.css";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import YouTube from "react-youtube";

// Quiz components
import PhishingQuiz from "./PhishingQuiz";
import RansomwareQuiz from "./RansomwareQuiz";
import MalwareQuiz from "./MalwareQuiz";
import DosQuiz from "./DosQuiz";

// Extract YouTube ID
const extractYouTubeID = (url) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

// Courses data
const courses = [
  {
    id: 1,
    title: "Phishing email",
    category: "Phishing",
    progress: 0,
    youtubeLink: "https://youtu.be/XBkzBrXlle0?si=0MYUDeJt_B89CUTy",
    type: "video",
  },
  {
    id: 2,
    title: "Malware Analysis",
    category: "Malware",
    progress: 0,
    youtubeLink: "https://youtu.be/mqzP7gJDM2s?si=ar9DKZQMbHRQ1ILo",
    type: "video",
  },
  {
    id: 3,
    title: "Ransomware",
    category: "Ransomware",
    progress: 0,
    youtubeLink: "https://youtu.be/-KL9APUjj3E?si=fd-JiDlwljs_Fh6y",
    type: "video",
  },
  {
    id: 4,
    title: "Dos",
    category: "Dos",
    progress: 0,
    youtubeLink: "https://youtu.be/bDAY-oUP0DQ?si=z45YalnlCbD4IgmA",
    type: "video",
  },
  {
    id: 5,
    title: "Social Engineering",
    category: "Social Engineering",
    progress: 0,
    youtubeLink: "https://youtu.be/Vo1urF6S4u0?si=bWVBkfjwYb6MQoYu",
    type: "video",
  },
  {
    id: 6,
    title: "Brute force",
    category: "Brute force",
    progress: 0,
    youtubeLink: "https://youtu.be/_KZuBMBZdeU?si=c6LN31_F09cnwrCk",
    type: "video",
  },
  {
    id: 7,
    title: "Footprinting",
    category: "Footprinting",
    progress: 0,
    youtubeLink: "https://youtu.be/uIY6vUKDs04?si=V7pN2OmuJCR_rXGe",
    type: "video",
  },
  {
    id: 8,
    title: "Digital Forensic",
    category: "Digital Forensic",
    progress: 0,
    youtubeLink: "https://youtu.be/ZUqzcQc_syE?si=X-JjI-TPGIlUCASM",
    type: "video",
  },
];

const Learning = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [greeting, setGreeting] = useState({ text: "", name: "" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [videoProgress, setVideoProgress] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const playersRef = useRef({});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const hour = new Date().getHours();
    const greet =
      hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    if (currentUser) {
      const username = currentUser.email.split("@")[0];
      setGreeting({ text: greet, name: username });
    } else {
      setGreeting({ text: greet, name: "" });
    }
  }, [currentUser]);

  useEffect(() => {
    const interval = setInterval(() => {
      Object.entries(playersRef.current).forEach(([id, player]) => {
        if (player?.getCurrentTime && player?.getDuration) {
          const currentTime = player.getCurrentTime();
          const duration = player.getDuration();
          const percentage = Math.floor((currentTime / duration) * 100);

          setVideoProgress((prev) => ({
            ...prev,
            [id]: percentage,
          }));

          if (currentUser) {
            setDoc(
              doc(db, "UserProgress", `${currentUser.email}_course_${id}`),
              {
                email: currentUser.email,
                courseId: id,
                progress: percentage,
                lastUpdated: new Date(),
              },
              { merge: true }
            );
          }
        }
      });
    }, 0);

    return () => clearInterval(interval);
  }, [currentUser]);

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const onPlayerReady = (id, event) => {
    playersRef.current[id] = event.target;
  };

  const renderQuizComponent = (category) => {
    switch (category) {
      case "Phishing":
        return <PhishingQuiz />;
      case "Malware":
        return <MalwareQuiz />;
      case "Ransomware":
        return <RansomwareQuiz />;
      case "Dos":
        return <DosQuiz />;
      default:
        return null;
    }
  };

  return (
    <div className="learning-container">
      <aside className="sidebar">
        <h2>Categories</h2>
        <ul>
          <li onClick={() => setSelectedCategory("All")}>All Courses</li>
          <li onClick={() => setSelectedCategory("Malware")}>Malware</li>
          <li onClick={() => setSelectedCategory("Phishing")}>Phishing emails</li>
          <li onClick={() => setSelectedCategory("Dos")}>DoS</li>
          <li onClick={() => setSelectedCategory("Ransomware")}>Ransomware</li>
        </ul>
      </aside>

      <main className="course-list">
        <div className="learning-header">
          <h1>
            {greeting.text}
            {greeting.name && (
              <span style={{ color: "#32cd32", fontWeight: "bold" }}>
                {" "}
                {greeting.name},
              </span>
            )}
          </h1>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
        </div>

        <div className="highlight-section">
          <div className="highlight-card">
            <div className="highlight-content">
              <h2>Interactive Cybersecurity Lessons</h2>
              <p>Watch videos, take quizzes, and track your progress in real-time.</p>
              <div className="video-card-row">
                <div className="video-card">
                  <h3>Introduction to Cyber Attacks</h3>
                  <p>Learn the basics of cyber threats and how to identify them.</p>
                  <a
                    href="https://www.youtube.com/watch?v=Vo1urF6S4u0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="video-link"
                  >
                    ▶ Watch Video
                  </a>
                </div>

                <div className="video-card">
                  <h3>Phishing Simulation</h3>
                  <p>Watch how phishing attacks work and how to protect yourself.</p>
                  <a
                    href="https://www.youtube.com/watch?v=Vo1urF6S4u0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="video-link"
                  >
                    ▶ Watch Video
                  </a>
                </div>

                <div className="video-card">
                  <h3>Malware Analysis</h3>
                  <p>Understand how malware spreads and how analysts detect it.</p>
                  <a
                    href="https://www.youtube.com/watch?v=Vo1urF6S4u0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="video-link"
                  >
                    ▶ Watch Video
                  </a>
                </div>
              </div>
              <button className="start-button">Start Learning</button>
            </div>
          </div>
        </div>

        <div className="courses">
          {filteredCourses.map((course) => {
            const progress =
              course.type === "video"
                ? videoProgress[course.id] || course.progress
                : course.progress;

            return (
              <div key={course.id} className="course-card">
                {course.youtubeLink ? (
                  <YouTube
                    videoId={extractYouTubeID(course.youtubeLink)}
                    opts={{ height: "380px", width: "100%" }}
                    onReady={(e) => onPlayerReady(course.id, e)}
                    className="youtube-player"
                  />
                ) : (
                  <p>No video link</p>
                )}

                <h3>{course.title}</h3>
                <p>{course.category}</p>
                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p>{progress}% completed</p>

                {renderQuizComponent(course.category)}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Learning;
