import { Routes, Route, Link, useParams } from "react-router-dom";

const phones = [
  {
    brand: "oppo",
    name: "Oppo Find",
    price: "₹ 74,999",
    img: "https://tse1.mm.bing.net/th/id/OIP.GuBe0ehBN6VdVL3vIgl1kgHaHa?pid=Api&P=0&h=180",
    route: "/oppo",
    description: `The Oppo Find offers a sleek and modern design.
Perfect for gaming, photography, and daily use.`
  },
  {
    brand: "iphone",
    name: "iPhone 15 Pro",
    price: "₹ 1,39,900",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-family-hero",
    route: "/iphone",
    description: `The iPhone 15 Pro delivers premium performance.
It comes with an advanced camera system.`
  },
  {
    brand: "samsung",
    name: "Samsung Galaxy",
    price: "₹ 89,999",
    img: "https://www.sammobile.com/wp-content/uploads/2021/01/galaxy-a32-5g-featured.jpg",
    route: "/samsung",
    description: `Samsung Galaxy combines style and power.
Designed for reliability and innovation.`
  }
];

const styles = {
  container: {
    maxWidth: 1000,
    margin: "auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px",
  },
  homeGrid: {
    display: "flex",
    gap: 24,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: 10,
    width: 220,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    textDecoration: "none",
    color: "#333",
    padding: 15,
    transition: "transform 0.2s ease",
  },
  img: {
    width: "150px",
    height: "150px",
    objectFit: "contain",
    marginBottom: 12,
  },
  phoneName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  phonePrice: {
    color: "#0077cc",
    fontWeight: "bold",
    fontSize: 16,
  },
  backLink: {
    display: "inline-block",
    marginTop: 20,
    textDecoration: "none",
    color: "#0077cc",
    fontWeight: "bold",
  },
};

// ---------------- HOME PAGE ----------------

function Home() {
  return (
    <div style={styles.container}>
      <h1>Mobile Shop</h1>

      <div style={styles.homeGrid}>
        {phones.map((phone) => (
          <Link
            key={phone.route}
            to={phone.route}
            style={styles.card}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img src={phone.img} alt={phone.name} style={styles.img} />
            <div style={styles.phoneName}>{phone.name}</div>
            <div style={styles.phonePrice}>{phone.price}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ---------------- PHONE DETAIL PAGE ----------------

function PhoneDetail({ brand }) {
  const phone = phones.find((p) => p.brand === brand);

  if (!phone) {
    return (
      <div style={styles.container}>
        <h2>Phone Not Found</h2>
        <Link to="/" style={styles.backLink}>Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>{phone.name}</h1>

      <img
        src={phone.img}
        alt={phone.name}
        style={{ maxWidth: 300, marginBottom: 15 }}
      />

      <p style={{ fontSize: 18, fontWeight: "bold" }}>Price: {phone.price}</p>

      <p style={{ fontSize: 16, lineHeight: "1.6", marginTop: 15 }}>
        {phone.description}
      </p>

      <Link to="/" style={styles.backLink}>← Back to Home</Link>
    </div>
  );
}

function PhonePage() {
  const { brand } = useParams();
  return <PhoneDetail brand={brand} />;
}

// ---------------- ROUTER ----------------

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:brand" element={<PhonePage />} />
    </Routes>
  );
}