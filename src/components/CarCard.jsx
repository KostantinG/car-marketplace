export default function CarCard({ car }) {
  return (
    <div style={styles.card}>
      <img src={car.image} alt={car.model} style={styles.image} />

      <div style={styles.content}>
        <h3>
          {car.brand} {car.model}
        </h3>

        <p>Year: {car.year}</p>
        <p>Fuel: {car.fuel}</p>
        <p>Mileage: {car.mileage} km</p>
        <h2 style={{ color: "black" }}>€{car.price}</h2>
        <p>{car.description}</p>

        <button style={styles.button}>View Details</button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "300px",
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "15px",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "#111",
    color: "white",
    border: "none",
    borderRadius: "6px",
  },
};