import { useState } from "react";
import CarCard from "../components/CarCard";

export default function Home() {
  const [search, setSearch] = useState("");

  const cars = [
    {
      id: 1,
      brand: "Audi",
      model: "A4",
      year: 2019,
      price: 24500,
      mileage: 120000,
      fuel: "Diesel",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 2,
      brand: "Audi",
      model: "A6",
      year: 2020,
      price: 33000,
      mileage: 90000,
      fuel: "Petrol",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      brand: "Audi",
      model: "Q7",
      year: 2018,
      price: 38000,
      mileage: 150000,
      fuel: "Diesel",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
    },
  ];

  const filteredCars = cars.filter((car) =>
    car.model.toLowerCase().includes(search.toLowerCase())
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