import { useState } from "react";

export default function AddCar() {
  const [formData, setFormData] = useState({
    model: "",
    year: "",
    price: "",
    mileage: "",
    fuel: "",
    image: "",
    description: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newCar = {
      ...formData,
      brand: "Audi",
    };

    console.log("New car:", newCar);
    alert("Car added successfully!");
  }
  function handleSubmit(e) {
    e.preventDefault();
  
    fetch("http://localhost:3001/cars", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        brand: "Audi",
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Car added!");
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

        <h1 style={styles.title}>Add Audi Listing</h1>
        <p style={styles.subtitle}>Create a new Audi car listing</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="model"
            placeholder="Model (A4, A6, Q7...)"
            value={formData.model}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="number"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price in €"
            value={formData.price}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="number"
            name="mileage"
            placeholder="Mileage in km"
            value={formData.mileage}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <select
            name="fuel"
            value={formData.fuel}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select fuel type</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
          </select>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <textarea
            name="description"
            placeholder="Car description"
            value={formData.description}
            onChange={handleChange}
            style={styles.textarea}
            rows="5"
            required
          />

          <button type="submit" style={styles.button}>
            Add Car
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
    padding: "30px 20px",
  },
  card: {
    width: "100%",
    maxWidth: "520px",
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
  textarea: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
    resize: "vertical",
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