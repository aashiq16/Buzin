import React, { useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import PostGrid from "./PostGrid";
import EditProfile from "./EditProfile";

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [showEdit, setShowEdit] = useState(false);

  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [postMessage, setPostMessage] = useState("");

  // Fetch profile info
  useEffect(() => {
    async function fetchProfile() {
      const user = auth.currentUser;
      if (!user) return;
      const profileRef = doc(db, "profiles", user.uid);
      const profileSnap = await getDoc(profileRef);
      if (profileSnap.exists()) {
        setProfile(profileSnap.data());
      }
      setLoadingProfile(false);
    }
    fetchProfile();
  }, []);

  // Fetch user posts realtime
  useEffect(() => {
    if (!profile) return;
    const user = auth.currentUser;
    if (!user) return;
    const postsRef = collection(db, "posts");
    const q = query(postsRef, where("userId", "==", user.uid), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPosts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPosts(fetchedPosts);
      setLoadingPosts(false);
    });
    return () => unsubscribe();
  }, [profile]);

  // Handle submitting a new post
  const handlePostSubmit = async (e) => {
    e.preventDefault();
    setPostMessage("");
    if (!postContent.trim()) {
      setPostMessage("Post content cannot be empty.");
      return;
    }
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("User not logged in");
      await addDoc(collection(db, "posts"), {
        userId: user.uid,
        title: postTitle.trim() || null,
        content: postContent.trim(),
        createdAt: serverTimestamp(),
      });
      setPostTitle("");
      setPostContent("");
      setPostMessage("Post added!");
    } catch (err) {
      setPostMessage("Failed to add post: " + err.message);
    }
  };

  if (loadingProfile) return <p style={styles.loading}>Loading profile...</p>;
  if (!profile) return <p style={styles.loading}>Profile not found.</p>;

  return (
    <div style={styles.container}>

      {/* Profile Header */}
      <div style={styles.headerContainer}>
        <div style={styles.avatarWrapper}>
          <img
            src={profile.profilePic || "https://via.placeholder.com/160"}
            alt="Profile Pic"
            style={styles.avatar}
          />
        </div>

        <div style={styles.profileInfo}>
          <div style={styles.usernameRow}>
            <h2 style={styles.username}>@{profile.username}</h2>
            <button onClick={() => setShowEdit(true)} style={styles.editButton}>Edit Profile</button>
          </div>

          <h1 style={styles.name}>{profile.name}</h1>
          <p style={styles.bio}>{profile.bio || "No bio yet."}</p>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEdit && (
        <EditProfile
          existingProfile={profile}
          onClose={() => setShowEdit(false)}
          onProfileUpdated={(updatedProfile) => setProfile(updatedProfile)}
        />
      )}

      {/* Add Post Section */}
      <section style={styles.addPostSection}>
        <h3 style={styles.sectionTitle}>Add New Post</h3>
        <form onSubmit={handlePostSubmit} style={styles.postForm}>
          <input
            type="text"
            placeholder="Post Title (optional)"
            value={postTitle}
            onChange={e => setPostTitle(e.target.value)}
            style={styles.input}
          />
          <textarea
            placeholder="Write your post here..."
            value={postContent}
            onChange={e => setPostContent(e.target.value)}
            rows={4}
            required
            style={styles.textarea}
          />
          <button type="submit" style={styles.postButton}>Post</button>
          {postMessage && <p style={{ marginTop: 8, color: postMessage.includes("added") ? "green" : "red" }}>{postMessage}</p>}
        </form>
      </section>

      {/* Posts Display */}
      <h3 style={styles.postsTitle}>Your Posts</h3>
      <PostGrid posts={posts} loading={loadingPosts} />

    </div>
  );
}

const styles = {
  container: {
    maxWidth: 900,
    margin: "40px auto",
    padding: "0 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  headerContainer: {
    display: "flex",
    gap: 40,
    marginBottom: 40,
    alignItems: "center",
  },
  avatarWrapper: {
    flexShrink: 0,
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0 0 20px rgba(102,126,234,0.7)",
  },
  usernameRow: {
    display: "flex",
    alignItems: "center",
    gap: 20,
  },
  username: {
    fontSize: 24,
    fontWeight: "700",
  },
  editButton: {
    backgroundColor: "#4CAF50",
    border: "none",
    padding: "10px 20px",
    borderRadius: 25,
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: 16,
  },
  name: {
    fontSize: 32,
    fontWeight: "700",
    marginTop: 10,
  },
  bio: {
    fontStyle: "italic",
    color: "#444",
    marginTop: 10,
    maxWidth: 500,
  },
  addPostSection: {
    marginBottom: 50,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  postForm: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    maxWidth: 600,
  },
  input: {
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    border: "1.5px solid #ccc",
    outlineColor: "#667eea",
  },
  textarea: {
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    border: "1.5px solid #ccc",
    resize: "vertical",
    outlineColor: "#667eea",
  },
  postButton: {
    padding: 14,
    backgroundColor: "#667eea",
    border: "none",
    color: "#fff",
    fontWeight: "700",
    borderRadius: 12,
    cursor: "pointer",
  },
  postsTitle: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  loading: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
    color: "#555",
  },
};

export default ProfilePage;
