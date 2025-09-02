import React, { useState } from "react";
import { auth, db } from "./firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function CreateProfile() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    bio: "",
    location: "",
    interests: "",
    website: "",
    profilePic: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const { name, username } = formData;

    if (!name || !username) {
      setMessage("Name and username are required.");
      return;
    }

    try {
      const user = auth.currentUser;
      if (!user) throw new Error("User not logged in");

      await setDoc(doc(db, "profiles", user.uid), {
        ...formData,
        email: user.email,
        createdAt: new Date(),
      });

      setMessage("✅ Profile created successfully!");
      navigate("/profile");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>✨ Create Your Social Profile ✨</h2>
        <p style={styles.subtitle}>Tell the world who you are 🌍</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Profile Picture */}
          <input
            type="url"
            name="profilePic"
            placeholder="Profile Picture URL (optional)"
            value={formData.profilePic}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="text"
            name="username"
            placeholder="Unique Username *"
            value={formData.username}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <textarea
            name="bio"
            placeholder="Write a short bio (Tell us about yourself)"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            style={{ ...styles.input, resize: "vertical" }}
          />

          <input
            type="text"
            name="location"
            placeholder="📍 Location"
            value={formData.location}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="interests"
            placeholder="🎯 Interests (e.g. music, coding, travel)"
            value={formData.interests}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="url"
            name="website"
            placeholder="🔗 Personal Website / Social Link"
            value={formData.website}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            🚀 Save My Profile
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: 15,
              fontWeight: 600,
              color: message.includes("success") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    background: "#ffffffdd",
    borderRadius: 20,
    padding: 40,
    maxWidth: 500,
    width: "100%",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    textAlign: "center",
    backdropFilter: "blur(10px)",
  },
  title: {
    marginBottom: 10,
    color: "#333",
    fontSize: 26,
    fontWeight: 700,
  },
  subtitle: {
    marginBottom: 25,
    color: "#555",
    fontSize: 15,
    fontStyle: "italic",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    marginBottom: 15,
    padding: "14px 16px",
    borderRadius: 10,
    border: "1.5px solid #ddd",
    fontSize: 15,
    outlineColor: "#ff758c",
    transition: "all 0.3s",
    fontFamily: "inherit",
  },
  button: {
    background: "linear-gradient(90deg, #ff758c 0%, #ff7eb3 100%)",
    border: "none",
    padding: "14px",
    borderRadius: 10,
    color: "white",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(255,118,136,0.5)",
    transition: "transform 0.2s, background 0.3s",
  },
};

export default CreateProfile;
