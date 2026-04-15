import { useEffect, useState } from "react";
import CarCard from "../components/CarCard";

export default function Home() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/cars")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((error) => console.log("Error fetching cars:", error));
  }, []);

  const filteredCars = cars.filter((car) =>
    `${car.brand} ${car.model}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1>Find Your Audi</h1>

        <input
          type="text"
          placeholder="Search model..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      <div style={styles.grid}>
        {filteredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f3f4f6",
    minHeight: "100vh",
  },
  hero: {
    padding: "50px",
    textAlign: "center",
    background: "#111",
    color: "white",
  },
  search: {
    marginTop: "20px",
    padding: "10px",
    width: "250px",
    borderRadius: "6px",
    border: "none",
  },
  grid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
    padding: "40px",
  },
};