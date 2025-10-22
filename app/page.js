"use client";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <main style={styles.main}>
      <div style={styles.content}>
        {/* ✅ Logo */}
        <img
          src="/logo.png" // Make sure it's in frontend/public/
          alt="ViTGreen Logo"
          style={styles.logo}
        />

        {/* ✅ Tagline */}
        <p style={styles.subtitle}>Planting Today for a Greener Tomorrow!</p>

        {/* ✅ Button */}
        <button style={styles.button} onClick={() => router.push("/vision")}>
          Get Started
        </button>

        {/* ✅ Dots */}
        <div style={styles.dots}>
          <span style={{ ...styles.dot, backgroundColor: "#2E7D32" }}></span>
          <span style={styles.dot}></span>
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
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center", // ✅ vertically centers content perfectly
    fontFamily: "Roboto, sans-serif",
  },
  content: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
  },
  logo: {
    width: "180px",
    height: "auto",
    objectFit: "contain",
  },
  subtitle: {
    fontSize: "16px",
    color: "#2E7D32",
    marginTop: "10px",
  },
  button: {
    backgroundColor: "#2E7D32",
    color: "#fff",
    padding: "12px 28px",
    border: "none",
    borderRadius: "24px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "20px",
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
