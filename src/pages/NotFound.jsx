import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Oups ! Page introuvable.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;
