import React, { useState, useEffect } from "react";
import { FaUsers, FaBook, FaLaptopCode } from "react-icons/fa";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("learning");
  const [sections, setSections] = useState({
    learning: [],
    training: [],
    simulation: [],
  });
  const [loading, setLoading] = useState(true);

  const courseMap = {
    1: "Phishing Email",
    2: "Malware Analysis",
    3: "Ransomware",
    4: "DDoS",
  };

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const q = query(
            collection(db, "UserProgress"),
            where("email", "==", user.email)
          );
          const snapshot = await getDocs(q);
          const learningData = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              title: courseMap[data.courseId] || `Course ${data.courseId}`,
              progress: data.progress,
            };
          });

          setSections({
            learning: learningData,
            training: [],
            simulation: [],
          });
        } catch (error) {
          console.error("Error fetching user progress:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSectionClick = (section) => {
    setActiveSection(section);
  };

  if (loading) return <div>Loading Dashboard...</div>;

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background-color: #f4f6f8;
        }

        .dashboard-container {
          display: flex;
          height: 100vh;
          overflow: hidden;
        }

        .sidebar {
          width: 240px;
          background-color:#1d1d1d;
          color: #fff;
          padding: 30px 20px;
          display: flex;
          flex-direction: column;
        }

        .sidebar h1 {
          font-size: 22px;
          margin-bottom: 40px;
         color: #fff;
           font-family: "VT323", monospace;

        }

        .sidebar ul {
          list-style: none;
          padding: 0;
        }

        .sidebar li {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          margin-bottom: 12px;
          cursor: pointer;
          border-radius: 6px;
          transition: background 0.3s;
        }

        .sidebar li:hover,
        .sidebar li.active {
          background-color: #333;
        }

   


        .main-content {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
          width: 550px;
          display: flex;
          flex-direction: column;
          color:#4caf50;
          
        }

.card-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 2 columns */
  gap: 20px; /* smaller space between cards */
  max-width: 600px;  /* or 550px, adjust as needed */
  margin: 0 auto;    /* center it horizontally */
  margin-left:100px;
}


        .card {
          background-color: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s ease;
          min-height: 85px;   
           width:270px;
        
        }

        .card:hover {
          transform: translateY(-4px);
        }

        .card h3 {
          margin: 0 0 12px;
          font-size: 18px;
        }

        .progress-bar {
          width: 100%;
          background-color: #eee;
          height: 10px;
          border-radius: 5px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background-color: #4caf50;
          width: 0%;
          transition: width 0.4s ease;
        }

        .progress-text {
          font-size: 13px;
          margin-top: 8px;
          color: #666;
        }
          .section-divider {
            border: none;
            height: 0.08px;
            background-color: #ccc; /* or any color you want */
            margin: -35px 0 20px 0;
             z-index: 10;
}
             .card-wrapper {
              width: 100%;
              max-width: 1000px;
}
      `}</style>

      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <h1>Dashboard</h1>
          <hr className="section-divider" />
          <ul>
            <li
              className={activeSection === "learning" ? "active" : ""}
              onClick={() => handleSectionClick("learning")}
            >
              <FaBook /> Learning
            </li>
            <li
              className={activeSection === "training" ? "active" : ""}
              onClick={() => handleSectionClick("training")}
            >
              <FaLaptopCode /> Training
            </li>
            <li
              className={activeSection === "simulation" ? "active" : ""}
              onClick={() => handleSectionClick("simulation")}
            >
              <FaUsers /> Simulation
            </li>
          </ul>
        </aside>

        {/* Main Content */}
      
      <div className="main-content">
               
        <h1>{activeSection} Section</h1>
        <div className="card-container">
          {sections[activeSection].length > 0 ? (
            sections[activeSection].map((item, index) => (
              <div key={index} className="card">
                <h3>{item.title}</h3>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
                <div className="progress-text">
                  Progress: {item.progress}%
                </div>
              </div>
            ))
          ) : (
            <p>No data available for this section.</p>
          )}
        </div>
      </div>
          </div>
       
   
    </>
  );
};

export default Dashboard;
