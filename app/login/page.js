"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { API_BASE } from "../../utils/config";  // ✅ Correct path for app/login/page.js

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  setLoading(true);

  try {
    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);

    const res = await fetch("https://unwelcomed-arbored-mia.ngrok-free.dev/login", {
      method: "POST",
      body: formData,
    });

    const text = await res.text(); // 👈 read raw response first
    console.log("Server raw response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      throw new Error("Invalid server response");
    }

    if (res.ok && data.success) {
      console.log("✅ Login success:", data);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      alert(`Welcome ${username}!`);
      router.push("/home");
    } else {
      console.error("❌ Login failed:", data);
      alert("Login failed. Please check your username or password.");
    }
  } catch (error) {
    console.error("Login failed:", error);
    alert("Login failed. Please check your username or password.");
  } finally {
    setLoading(false);
  }
};

  return (
    <main
      style={{
        backgroundColor: "#F5F5F5",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "320px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#2E7D32", fontWeight: "bold", marginBottom: "8px" }}>
          WELCOME TO
        </h1>
        <h2 style={{ color: "#2E7D32", marginBottom: "24px" }}>ViTGreen</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Don’t have an account?{" "}
          <span
            onClick={() => alert("Access restricted to authorized users only.")}
            style={{
              color: "#2E7D32",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            Sign up
          </span>
        </p>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  backgroundColor: "#2E7D32",
  color: "white",
  border: "none",
  borderRadius: "24px",
  padding: "10px 24px",
  width: "100%",
  cursor: "pointer",
};