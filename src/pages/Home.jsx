import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./Home.css";

function Home() {
  const { etudiants } = useContext(StudentContext);

  return (
    <section className="home">
      <h1>Bienvenue à l'ISIMA</h1>
      <h2>Application de gestion des étudiants</h2>

      <p>Cette application permet de gérer les informations des étudiants.</p>
      <p>
        Consultez la liste des étudiants, ajoutez de nouveaux étudiants et modifiez leurs
        informations.
      </p>

      <p className="home-count">Nombre d'étudiants : {etudiants.length}</p>

      <Link className="home-btn" to="/etudiants">
        Voir les étudiants
      </Link>
    </section>
  );
}

export default Home;
