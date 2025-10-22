"use client";
import { useRouter } from "next/navigation";

export default function DonePage() {
  const router = useRouter();

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>✅ Analysis Complete!</h1>
      <p style={styles.text}>
        Your image has been analyzed successfully. You can share or explore more
        areas to analyze.
      </p>

      <div style={styles.buttons}>
        <button style={styles.button} onClick={() => router.push("/home")}>
          🏡 Back to Home
        </button>

        <button
          style={styles.secondaryButton}
          onClick={() => router.push("/home")}
        >
          🌿 Try Another Image
        </button>
      </div>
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
    backgroundColor: "#ffffff",
    textAlign: "center",
    fontFamily: "Roboto, sans-serif",
    padding: "20px",
  },
  title: { color: "#2E7D32", fontSize: "26px", marginBottom: "16px" },
  text: { color: "#333", fontSize: "18px", marginBottom: "24px" },
  buttons: { display: "flex", flexDirection: "column", gap: "12px" },
  button: {
    backgroundColor: "#2E7D32",
    color: "white",
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
  secondaryButton: {
    backgroundColor: "#E0E0E0",
    color: "#2E7D32",
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
};
