import { useState } from "react";
import { Link } from "react-router-dom";
import photo from "../assets/hero.png";
import "./StudentCard.css";

function StudentCard({ etudiant, onSupprimer, onModifier }) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);
  const { id, prenom, nom, email, telephone, filiere, anneeEtude, groupe, ville, image } = etudiant;

  return (
    <article className="fiche">
      <div className="fiche-top">
        <img className="fiche-avatar" src={image || photo} alt={`Photo de ${prenom} ${nom}`} />
        <div>
          <h3>
            <Link to={`/etudiants/${id}`}>
              {prenom} {nom}
            </Link>
          </h3>
          <p className="fiche-filiere">{filiere}</p>
        </div>
      </div>

      <ul className="fiche-infos">
        <li>
          <span>Année :</span> {anneeEtude}
        </li>
        <li>
          <span>Groupe :</span> {groupe || "-"}
        </li>
        <li>
          <span>Ville :</span> {ville || "-"}
        </li>
        {coordonneesVisibles && (
          <>
            <li>
              <span>Email :</span> {email}
            </li>
            <li>
              <span>Téléphone :</span> {telephone}
            </li>
          </>
        )}
      </ul>

      <button
        type="button"
        className="fiche-toggle"
        onClick={() => setCoordonneesVisibles((visible) => !visible)}
      >
        {coordonneesVisibles ? "Masquer les coordonnées" : "Afficher les coordonnées"}
      </button>

      <div className="fiche-actions">
        <Link to={`/etudiants/${id}`} className="btn-contact">
          Voir les détails
        </Link>
        <button type="button" className="btn-edit" onClick={() => onModifier(etudiant)}>
          Modifier
        </button>
        <button type="button" className="btn-delete" onClick={() => onSupprimer(id)}>
          Supprimer
        </button>
      </div>
    </article>
  );
}

export default StudentCard;
