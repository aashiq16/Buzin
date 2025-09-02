// src/Sidebar.js
import React, { useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";


function Sidebar() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const profileRef = doc(db, "profiles", user.uid);
      const profileSnap = await getDoc(profileRef);
      if (profileSnap.exists()) {
        setProfile(profileSnap.data());
      }
    };
    fetchProfile();
  }, []);

  const currentPath = location.pathname;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/AuthPage");
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Failed to log out. Please try again.");
    }
  };

  return (
    <aside style={styles.sidebar}>
      <nav style={styles.nav}>
        <button
          onClick={() => navigate("/profile")}
          style={currentPath === "/profile" ? styles.activeNavButton : styles.navButton}
        >
          My Profile
        </button>
        <button
          onClick={() => navigate("/feed")}
          style={currentPath === "/feed" ? styles.activeNavButton : styles.navButton}
        >
          Feed
        </button>
      </nav>
      <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 280,
    background: "#fff",
    borderRight: "1px solid #e1e1e1",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  profileSummary: {
    textAlign: "center",
    marginBottom: 40,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: 15,
    boxShadow: "0 0 10px rgba(102, 126, 234, 0.6)",
  },
  placeholder: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    backgroundColor: "#667eea",
    color: "#fff",
    fontSize: 48,
    fontWeight: "bold",
    lineHeight: "100px",
    marginBottom: 15,
    boxShadow: "0 0 10px rgba(102, 126, 234, 0.6)",
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
    color: "#333",
  },
  username: {
    fontSize: 14,
    color: "#777",
    marginBottom: 20,
  },
  nav: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  navButton: {
    padding: "12px 16px",
    fontSize: 18,
    border: "none",
    background: "transparent",
    color: "#333",
    cursor: "pointer",
    borderRadius: 8,
    textAlign: "left",
    transition: "background-color 0.3s",
  },
  activeNavButton: {
    padding: "12px 16px",
    fontSize: 18,
    border: "none",
    backgroundColor: "#667eea",
    color: "#fff",
    cursor: "pointer",
    borderRadius: 8,
    textAlign: "left",
    fontWeight: "700",
  },
  logoutButton: {
    marginTop: 20,
    padding: "12px 16px",
    fontSize: 18,
    border: "none",
    backgroundColor: "#e53e3e",
    color: "#fff",
    cursor: "pointer",
    borderRadius: 8,
  },
};

export default Sidebar;
