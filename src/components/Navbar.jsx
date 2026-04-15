import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logoContainer}>
        <img
          src="https://cdn.freebiesupply.com/logos/large/2x/audi-1-logo-black-and-white.png"
          alt="Audi"
          style={styles.logo
          }
        />
      </div>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
        <Link to="/add-car" style={styles.link}>Add Car</Link>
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
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "600",
  },
};