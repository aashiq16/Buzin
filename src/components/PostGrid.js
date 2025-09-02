import React from "react";

function PostGrid({ posts, loading }) {
  if (loading) return <p>Loading posts...</p>;
  if (!posts.length) return <p>No posts available.</p>;

  return (
    <div style={styles.grid}>
      {posts.map((post) => {
        const userName = post.userName?.trim() || "";
        const safeUserName = userName.length > 0 ? userName : "User";
        const userInitial = safeUserName[0].toUpperCase();

        return (
          <div key={post.id} style={styles.postCard}>
            {/* User Info Row */}
            <div style={styles.userInfo}>
              {post.userProfilePic ? (
                <img
                  src={post.userProfilePic}
                  alt={`${safeUserName}'s avatar`}
                  style={styles.userAvatar}
                />
              ) : (
                <div style={styles.userAvatarPlaceholder}>
                  {userInitial}
                </div>
              )}
              <span style={styles.userNameText}>{safeUserName}</span>
            </div>

            {/* Post content */}
            {post.imageUrl ? (
              <img src={post.imageUrl} alt="Post" style={styles.postImage} />
            ) : (
              <div style={styles.textPostContentWrapper}>
                {post.title && <h4 style={styles.textPostTitle}>{post.title}</h4>}
                <p style={styles.textPostContent}>{post.content}</p>
                <small style={styles.textPostDate}>
                  {post.createdAt?.toDate?.()?.toLocaleString() || "..."}
                </small>
              </div>
            )}

            {/* Caption for photo posts */}
            {post.imageUrl && (post.title || post.content) && (
              <div style={styles.caption}>
                {post.title && <p style={styles.captionTitle}>{post.title}</p>}
                {post.content && <p style={styles.captionContent}>{post.content}</p>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  grid: {
    display: "flex",
    flexDirection: "column",
    gap: 40,
    padding: 12,
    maxWidth: 700,
    margin: "0 auto",
  },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    padding: 12,
    gap: 14,
    borderBottom: "1px solid #ddd",
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    objectFit: "cover",
  },
  userAvatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    backgroundColor: "#aaa",
    color: "white",
    fontWeight: "700",
    fontSize: 20,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  userNameText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },
  postImage: {
    width: "100%",
    maxHeight: 420,
    objectFit: "cover",
    backgroundColor: "#eee",
  },
  caption: {
    padding: "8px 12px 16px",
    backgroundColor: "#f9f9f9",
    color: "#444",
  },
  captionTitle: {
    fontWeight: "600",
    marginBottom: 6,
  },
  captionContent: {
    fontSize: 14,
  },
  textPostContentWrapper: {
    padding: 16,
  },
  textPostTitle: {
    margin: "0 0 8px",
    fontWeight: "700",
    fontSize: 16,
  },
  textPostContent: {
    margin: "0 0 8px",
    fontSize: 14,
    whiteSpace: "pre-wrap",
    color: "#333",
  },
  textPostDate: {
    fontSize: 12,
    color: "#999",
  },
};

export default PostGrid;
