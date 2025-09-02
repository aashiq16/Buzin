import React, { useState, useEffect } from "react";
import { auth, db } from "../firebaseConfig";
import { doc, updateDoc } from "firebase/firestore";

function EditProfile({ onClose, onProfileUpdated, existingProfile }) {
  const [profileForm, setProfileForm] = useState({
    name: "",
    username: "",
    bio: "",
    location: "",
    website: "",
    profilePic: "",
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (existingProfile) {
      setProfileForm(existingProfile);
    }
  }, [existingProfile]);

  const handleChange = (e) => {
    setProfileForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  async function uploadImageToCloudinary(file) {
    const url = `https://api.cloudinary.com/v1_1/dk95yghl8/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "Profile_Pic");

    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to upload image");
    }

    const data = await response.json();
    return data.secure_url;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setUploading(true);

    try {
      let profilePicUrl = profileForm.profilePic || "";
      if (file) {
        profilePicUrl = await uploadImageToCloudinary(file);
      }

      const user = auth.currentUser;
      if (!user) throw new Error("User not logged in");

      const profileRef = doc(db, "profiles", user.uid);
      await updateDoc(profileRef, { ...profileForm, profilePic: profilePicUrl });

      setMessage("Profile updated successfully!");
      onProfileUpdated({ ...profileForm, profilePic: profilePicUrl });
      onClose();
    } catch (err) {
      setMessage("Failed to update profile: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={styles.modalBackdrop}>
      <div style={styles.modal}>
        <h3>Edit Profile</h3>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={profileForm.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="username"
            placeholder="Username"
            value={profileForm.username}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="location"
            placeholder="Location"
            value={profileForm.location}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            name="website"
            placeholder="Website"
            value={profileForm.website}
            onChange={handleChange}
            style={styles.input}
          />
          <textarea
            name="bio"
            placeholder="Bio"
            value={profileForm.bio}
            onChange={handleChange}
            style={styles.textarea}
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ marginTop: 12 }}
          />
          <div style={styles.buttons}>
            <button type="submit" disabled={uploading} style={styles.saveBtn}>
              {uploading ? "Uploading..." : "Save"}
            </button>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
          </div>
          {message && <p style={{ marginTop: 8 }}>{message}</p>}
        </form>
      </div>
    </div>
  );
}

const styles = {
  modalBackdrop: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 1000,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    borderRadius: 8,
    padding: 30,
    maxWidth: 450,
    width: "90%",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    marginTop: 10,
  },
  input: {
    padding: 12,
    borderRadius: 8,
    border: "1.5px solid #ccc",
    fontSize: 16,
    outlineColor: "#667eea",
  },
  textarea: {
    padding: 12,
    borderRadius: 8,
    border: "1.5px solid #ccc",
    fontSize: 16,
    resize: "vertical",
    outlineColor: "#667eea",
  },
  buttons: {
    display: "flex",
    gap: 12,
    marginTop: 10,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
    border: "none",
    padding: 12,
    fontWeight: "700",
    cursor: "pointer",
    color: "#fff",
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#ccc",
    borderRadius: 8,
    border: "none",
    padding: 12,
    fontWeight: "700",
    cursor: "pointer",
    color: "#333",
  },
};

export default EditProfile;
