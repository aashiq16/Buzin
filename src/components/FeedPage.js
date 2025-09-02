import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import { collection, query, orderBy, onSnapshot, doc, getDoc } from "firebase/firestore";
import PostGrid from "./PostGrid";

// Fetch and augment posts with user info based on userId
async function enrichPostsWithUserData(posts) {
  const enrichedPosts = await Promise.all(
    posts.map(async (post) => {
      try {
        const userRef = doc(db, "profiles", post.userId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const userData = userSnap.data();
          return { ...post, userName: userData.username, userProfilePic: userData.profilePic };
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
      return { ...post, userName: "Unknown", userProfilePic: null };
    })
  );
  return enrichedPosts;
}

function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const postsRef = collection(db, "posts");
    const q = query(postsRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Enrich posts with user profile info
      const postsWithUser = await enrichPostsWithUserData(postsData);
      setPosts(postsWithUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h1 style={{ marginBottom: 20, fontSize: 28, fontWeight: "700" }}>Feed</h1>
      <PostGrid posts={posts} loading={loading} />
    </div>
  );
}

export default FeedPage;
