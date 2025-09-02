// src/AuthPage.js
import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const toggleForm = () => {
    setMessage("");
    setIsLogin(!isLogin);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }

      const uid = userCredential.user.uid;
      const docRef = doc(db, "profiles", uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        navigate("/create-profile");
      } else {
        navigate("/profile");
      }

      setMessage(isLogin ? "🎉 Login successful!" : "✅ Account created, proceed to create profile.");

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>{isLogin ? "Welcome Back!" : "Join Us!"}</h1>
        <p style={styles.subtitle}>
          {isLogin ? "Log in to connect with your communities." : "Create an account to get started."}
        </p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password (min 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>
        {message && (
          <p
            style={{
              ...styles.message,
              color: message.includes("successful") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
        <p style={styles.toggleText}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={toggleForm} style={styles.toggleButton}>
            {isLogin ? "Sign Up" : "Log In"}
          </button>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px",
  },
  card: {
    background: "#ffffffee",
    borderRadius: "12px",
    padding: "40px",
    maxWidth: "400px",
    width: "100%",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "10px",
    color: "#333",
  },
  subtitle: {
    marginBottom: "30px",
    color: "#666",
    fontSize: "14px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "12px 16px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1.5px solid #ccc",
    fontSize: "16px",
    outlineColor: "#667eea",
    transition: "border-color 0.3s",
  },
  button: {
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    padding: "14px",
    borderRadius: "8px",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(102,126,234,0.6)",
    transition: "background 0.3s",
  },
  message: {
    marginTop: "15px",
    fontWeight: "600",
    fontSize: "14px",
  },
  toggleText: {
    marginTop: "25px",
    fontSize: "14px",
    color: "#444",
  },
  toggleButton: {
    background: "none",
    border: "none",
    color: "#667eea",
    fontWeight: "600",
    cursor: "pointer",
    textDecoration: "underline",
    padding: 0,
    marginLeft: "6px",
  },
};

export default AuthPage;
