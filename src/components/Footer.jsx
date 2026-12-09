import { Link } from "react-router-dom";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Uni App · <Link to="/contact">Nous contacter</Link>
      </p>
    </footer>
  );
};
