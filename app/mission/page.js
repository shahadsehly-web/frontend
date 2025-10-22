"use client";
import { useRouter } from "next/navigation";

export default function MissionScreen() {
  const router = useRouter();

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>Our Mission</h1>
        <p style={styles.text}>
          To empower communities by providing a user-friendly mobile application
          that identifies areas for reforestation, supporting the Saudi Green
          Initiative and enhancing urban ecosystems.
        </p>

        <button style={styles.button} onClick={() => router.push("/login")}>
          Done
        </button>

        <div style={styles.dots}>
          <span style={{ ...styles.dot, backgroundColor: "#2E7D32" }}></span>
          <span style={{ ...styles.dot, backgroundColor: "#2E7D32" }}></span>
          <span style={{ ...styles.dot, backgroundColor: "#2E7D32" }}></span>
        </div>
      </div>
    </main>
  );
}

const styles = {
  main: {
  height: "100vh",
  width: "100%",
  backgroundImage: "url('/background.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Roboto, sans-serif",
},
  container: {
    textAlign: "center",
    padding: "0 24px",
  },
  title: {
    fontSize: "26px",
    color: "#2E7D32",
    fontWeight: "bold",
    marginBottom: "16px",
  },
  text: {
    color: "#000000", // ✅ black text
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "40px",
  },
  button: {
    backgroundColor: "#2E7D32",
    color: "#fff",
    padding: "12px 28px",
    border: "none",
    borderRadius: "24px",
    fontSize: "16px",
    cursor: "pointer",
  },
  dots: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "8px",
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    backgroundColor: "#C8E6C9",
  },
};
