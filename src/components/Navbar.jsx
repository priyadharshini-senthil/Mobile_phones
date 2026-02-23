import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#111",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "30px"
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>

      <Link to="/oppo" style={{ color: "white", textDecoration: "none" }}>
        Oppo
      </Link>

      <Link to="/iphone" style={{ color: "white", textDecoration: "none" }}>
        iPhone
      </Link>

      <Link to="/samsung" style={{ color: "white", textDecoration: "none" }}>
        Samsung
      </Link>
    </nav>
  );
}

export default Navbar;