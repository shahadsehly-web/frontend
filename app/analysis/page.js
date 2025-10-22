"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { API_BASE } from "../../utils/config"; // ✅ correct relative path

export default function AnalysisPage() {
  const router = useRouter();
  const [gvi, setGvi] = useState(null);
  const [overlay, setOverlay] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("analysisData");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setGvi(parsed.gvi);
        setOverlay(parsed.overlay);
      } catch (err) {
        console.error("Error parsing analysis data:", err);
        router.push("/home");
      }
    } else {
      router.push("/home");
    }
  }, [router]);

  // ✅ Fix: check for null instead of falsy (so 0.0 works)
  if (gvi === null || !overlay) {
    return (
      <main style={styles.main}>
        <p>Loading analysis...</p>
      </main>
    );
  }

  // ✅ Save image with text BELOW the image
  const handleSaveWithText = () => {
    const img = new Image();
    img.src = overlay;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const extraHeight = 100;
      canvas.width = img.width;
      canvas.height = img.height + extraHeight;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, 0, 0);

      const gviText = `Green View Index (GVI): ${(gvi * 100).toFixed(2)}%`;
      ctx.font = `${Math.floor(img.width * 0.05)}px Roboto`;
      ctx.fillStyle = "#2E7D32";
      ctx.textAlign = "center";
      ctx.fillText(gviText, img.width / 2, img.height + 60);

      const finalImage = canvas.toDataURL("image/jpeg", 0.95);

      const link = document.createElement("a");
      link.href = finalImage;
      link.download = `ViTGreen_Analysis_${(gvi * 100).toFixed(2)}.jpg`;
      link.click();
    };
  };

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>🌿 Image Analysis Complete</h1>

      <img src={overlay} alt="Analyzed Image" style={styles.image} />

      <p style={styles.text}>
        Green View Index (GVI):{" "}
        <strong style={{ color: "#2E7D32" }}>
          {(parseFloat(gvi) * 100).toFixed(2)}%
        </strong>
      </p>

      <div style={styles.buttonGroup}>
        <button style={styles.saveButton} onClick={handleSaveWithText}>
          💾 Save Image with GVI
        </button>

        <button style={styles.doneButton} onClick={() => router.push("/done")}>
          ✅ Done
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
    fontFamily: "Roboto, sans-serif",
    padding: "24px",
    textAlign: "center",
  },
  title: { fontSize: "24px", color: "#2E7D32", marginBottom: "20px" },
  image: {
    width: "90%",
    maxWidth: "400px",
    borderRadius: "8px",
    marginBottom: "16px",
  },
  text: { fontSize: "18px", color: "#333", marginBottom: "20px" },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "20px",
  },
  saveButton: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
  doneButton: {
    backgroundColor: "#2E7D32",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
