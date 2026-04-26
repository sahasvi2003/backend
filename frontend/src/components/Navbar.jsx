import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{
      background: "#1a1a2e",
      padding: "16px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}>
      <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "20px", fontWeight: "bold" }}>
        Item Manager
      </Link>
      <div style={{ display: "flex", gap: "24px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/add" style={{ color: "white", textDecoration: "none" }}>Add Item</Link>
      </div>
    </nav>
  );
};

export default Navbar;