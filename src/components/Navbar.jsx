import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const navigate = useNavigate();

  useEffect(() => {
    function syncUser() {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    }

    window.addEventListener("storage", syncUser);
    window.addEventListener("authChanged", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("authChanged", syncUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.logoContainer}>
        <img
          src="https://cdn.freebiesupply.com/logos/large/2x/audi-1-logo-black-and-white.png"
          alt="Audi"
          style={styles.logo}
        />
      </div>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        {user ? (
          <>
            <span style={styles.userText}>Welcome, {user.name}</span>
            <Link to="/add-car" style={styles.link}>Add Car</Link>
            <button onClick={handleLogout} style={styles.button}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
    backgroundColor: "#111",
    borderBottom: "1px solid #333",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    height: "90px",
    filter: "brightness(0) invert(1)",
  },
  links: {
    display: "flex",
    gap: "22px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "600",
  },
  userText: {
    color: "white",
    fontWeight: "600",
  },
  button: {
    background: "transparent",
    border: "1px solid white",
    color: "white",
    borderRadius: "6px",
    padding: "8px 14px",
    cursor: "pointer",
    fontWeight: "600",
  },
};
