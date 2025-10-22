"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registered successfully!");
    router.push("/login");
  };

  return (
    <main style={styles.container}>
      <h1 style={{ color: "#2E7D32" }}>Register</h1>
      <p style={{ marginBottom: "24px" }}>Create your new account</p>
      <form onSubmit={handleRegister} style={styles.form}>
        <input name="name" placeholder="Full Name" onChange={handleChange} style={styles.input} />
        <input name="email" placeholder="Email" type="email" onChange={handleChange} style={styles.input} />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} style={styles.input} />
        <input name="password" placeholder="Password" type="password" onChange={handleChange} style={styles.input} />
        <button type="submit" style={styles.button}>Sign Up</button>
      </form>
    </main>
  );
}

const styles = {
  container: { display: "flex", flexDirection: "column", alignItems: "center", padding: "40px" },
  form: { display: "flex", flexDirection: "column", width: "300px" },
  input: { marginBottom: "12px", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" },
  button: { backgroundColor: "#2E7D32", color: "white", border: "none", borderRadius: "20px", padding: "10px" },
};
