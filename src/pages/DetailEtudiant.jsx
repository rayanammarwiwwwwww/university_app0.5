import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import photo from "../assets/hero.png";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((etudiant) => etudiant.id === Number(id));

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        ← Retour à la liste
      </Link>

      <h2>Détails de l'étudiant</h2>

      <img src={etudiant.image || photo} alt={`Photo de ${etudiant.prenom} ${etudiant.nom}`} />

      <ul className="detail-infos">
        <li>
          <span>Nom :</span> {etudiant.nom}
        </li>
        <li>
          <span>Prénom :</span> {etudiant.prenom}
        </li>
        <li>
          <span>Email :</span> {etudiant.email}
        </li>
        <li>
          <span>Téléphone :</span> {etudiant.telephone || "Non renseigné"}
        </li>
        <li>
          <span>Filière :</span> {etudiant.filiere}
        </li>
        <li>
          <span>Année :</span> {etudiant.anneeEtude}
        </li>
        <li>
          <span>Groupe :</span> {etudiant.groupe || "Non renseigné"}
        </li>
        <li>
          <span>Ville :</span> {etudiant.ville || "Non renseignée"}
        </li>
      </ul>
    </section>
  );
}

export default DetailEtudiant;
