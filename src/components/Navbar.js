import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBook,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaUserCircle,
} from "react-icons/fa";
import { IoIosArrowDropdown } from "react-icons/io";
import { getDoc, doc } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./Navbar.css";
import { onAuthStateChanged, signOut } from "firebase/auth";
import logo from "../assets/CyberEdge LABS.png";

const Navbar = () => {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            const data = userSnap.data();
            // Improved name fallback handling
            setUserName(data.name || data.displayName || user.displayName || "User");
            setUserEmail(data.email || user.email || "");
          } else {
            setUserName(user.displayName || "User");
            setUserEmail(user.email || "");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setUserName("");
        setUserEmail("");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    setUserName("");
    setUserEmail("");
  };

  return (
    <nav className="navbar">
      <Link to="/">
        <img src={logo} alt="Website Logo" width="130" />
      </Link>

      <ul className="nav-links">
        <li
          className="dropdown-wrapper"
          onMouseEnter={() => setServicesDropdownOpen(true)}
          onMouseLeave={() => setServicesDropdownOpen(false)}
        >
          <button className="dropdown-button">
            <IoIosArrowDropdown /> Services
          </button>
          {servicesDropdownOpen && (
            <ul className="dropdown">
              <li>
                <Link to="/dashboard">
                  <FaTachometerAlt className="icon" /> Dashboard
                </Link>
              </li>
              
              <li>
                <Link to="/learning">
                  <FaBook className="icon" /> Learning
                </Link>
              </li>
              <li>
                <Link to="/simulation">
                  <FaLaptopCode className="icon" /> Simulation
                </Link>
              </li>
            </ul>
          )}
        </li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/Help">Help</Link></li>

        {userName && (
          <li className="user-dropdown" onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
            <FaUserCircle className="user-icon" />
            {userDropdownOpen && (
              <div className="user-dropdown-menu">
                <div className="user-name">{userName}</div>
                <div className="user-email">{userEmail}</div>
                <button className="signout-btn" onClick={handleSignOut}>
                  Sign Out
                </button>
              </div>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
