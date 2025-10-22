"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE } from "../../utils/config"; // ✅ Correct relative path

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // ✅ Use the shared backend base URL
      const res = await fetch(`${API_BASE}/gvi`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      localStorage.setItem("analysisData", JSON.stringify(data));
      router.push("/analysis");
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to analyze image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>ViTGreen</h1>
      <p>Identify, Plant, Thrive With Your Urban Greening Partner!</p>

      <div style={styles.buttons}>
        {/* ✅ Upload from files */}
        <label style={styles.button}>
          Upload Image
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
        </label>

        {/* ✅ Use phone camera */}
        <label style={styles.button}>
          Take Picture
          <input
            type="file"
            accept="image/*"
            capture="environment" // ✅ opens back camera
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
        </label>

        <button onClick={() => router.push("/about")} style={styles.secondaryButton}>
          About
        </button>
      </div>

      {loading && <p>Analyzing image... please wait 🌱</p>}
    </main>
  );
}

const styles = {
  main: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    textAlign: "center",
    fontFamily: "Roboto, sans-serif",
  },
  title: {
    color: "#2E7D32",
    fontSize: "28px",
    marginBottom: "10px",
  },
  buttons: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginTop: "24px",
  },
  button: {
    backgroundColor: "#2E7D32",
    color: "white",
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
  secondaryButton: {
    backgroundColor: "#E0E0E0",
    color: "#2E7D32",
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
