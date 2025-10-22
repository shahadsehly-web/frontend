"use client";
import { useRouter } from "next/navigation";

export default function VisionScreen() {
  const router = useRouter();

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>Our Vision</h1>
        <p style={styles.text}>
          To create a sustainable urban environment in Saudi Arabia through
          innovative technology and community engagement, fostering greener
          cities for future generations.
        </p>

        <button style={styles.button} onClick={() => router.push("/mission")}>
          Next
        </button>

        <div style={styles.dots}>
          <span style={{ ...styles.dot, backgroundColor: "#2E7D32" }}></span>
          <span style={{ ...styles.dot, backgroundColor: "#2E7D32" }}></span>
          <span style={styles.dot}></span>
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
