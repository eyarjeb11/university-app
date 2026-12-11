import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav style={{ display: "flex", justifyContent: "center", gap: "20px", padding: "15px", backgroundColor: "#e0b0ff" }}>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>Accueil</Link>
      <Link to="/etudiants" style={{ color: "white", textDecoration: "none" }}>Étudiants</Link>
      <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link>
    </nav>
  );
};