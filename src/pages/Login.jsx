import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((users) => {
        const foundUser = users.find(
          (user) =>
            user.email === formData.email && user.password === formData.password
        );

        if (foundUser) {
          console.log("Logged in user:", foundUser);
          localStorage.setItem("user", JSON.stringify(foundUser));
          window.dispatchEvent(new Event("authChanged"));
          alert("Login successful!");
          setFormData({
            email: "",
            password: "",
          });
          navigate("/");
        } else {
          alert("Invalid email or password");
        }
      })
      .catch((error) => {
        console.error("Error logging in:", error);
        alert("Failed to login.");
      });
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <img
          src="https://www.logo.wine/a/logo/Audi/Audi-Logo.wine.svg"
          alt="Audi"
          style={styles.logo}
        />

        <h1 style={styles.title}>Login</h1>
        <br></br>
        <p style={styles.subtitle}>Sign in to manage your Audi listings</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #111, #1f2937)",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "35px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  logo: {
    height: "40px",
    marginBottom: "20px",
  },
  title: {
    margin: "0 0 10px 0",
    color: "#111",
  },
  subtitle: {
    marginBottom: "25px",
    color: "#666",
    fontSize: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
  },
  button: {
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#111",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },
};
