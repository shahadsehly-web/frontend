"use client";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  return (
    <main style={styles.main}>
      <div style={styles.overlay}></div>

      <div style={styles.content}>
        <h1 style={styles.title}>About ViTGreen</h1>
        <p style={styles.text}>
          ViTGreen is a sustainable urban greening app that helps users identify
          plants, promote greener spaces, and inspire eco-friendly communities.
          It empowers individuals and organizations to actively participate in
          environmental conservation.
        </p>

        <button style={styles.button} onClick={() => router.push("/home")}>
          🌱 Back to Home
        </button>
      </div>
    </main>
  );
}

const styles = {
  main: {
    position: "relative",
    height: "100vh",
    width: "100%",
    backgroundImage: "url('/background.jpg')", // ✅ place your image in public/background.jpg
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Roboto, sans-serif",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    zIndex: 1,
  },
  content: {
    position: "relative",
    zIndex: 2,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: "16px",
    padding: "32px",
    maxWidth: "600px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },
  title: {
    color: "#2E7D32",
    fontSize: "28px",
    marginBottom: "16px",
  },
  text: {
    fontSize: "18px",
    color: "#333",
    lineHeight: "1.6",
    marginBottom: "24px",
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
};
