import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";
import "./Etudiants.css";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
    setAfficherFormulaire(false);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) => anciensEtudiants.filter((etudiant) => etudiant.id !== id));

    if (etudiantAModifier?.id === id) {
      fermerFormulaire();
    }
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id ? { ...etudiantModifie, id: etudiant.id } : etudiant
      )
    );

    fermerFormulaire();
  }

  function fermerFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function basculerFormulaire() {
    if (afficherFormulaire) {
      fermerFormulaire();
    } else {
      setAfficherFormulaire(true);
    }
  }

  const terme = recherche.trim().toLowerCase();
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    [etudiant.prenom, etudiant.nom, etudiant.filiere, etudiant.ville].some((champ) =>
      (champ || "").toLowerCase().includes(terme)
    )
  );

  return (
    <section className="students">
      <div className="students-head">
        <div>
          <h1>Gestion des étudiants</h1>
          <p>
            {etudiantsFiltres.length} étudiant{etudiantsFiltres.length > 1 ? "s" : ""} affiché
            {etudiantsFiltres.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="students-toolbar">
          <label className="search">
            <input
              type="search"
              placeholder="Rechercher (nom, filière, ville)"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </label>
          <button className="btn-add" type="button" onClick={basculerFormulaire}>
            {afficherFormulaire ? "Fermer le formulaire" : "Ajouter un étudiant"}
          </button>
        </div>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
          onAnnuler={fermerFormulaire}
        />
      )}

      {etudiantsFiltres.length > 0 ? (
        <div className="student-grid">
          {etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              etudiant={etudiant}
              onModifier={modifierEtudiant}
              onSupprimer={supprimerEtudiant}
            />
          ))}
        </div>
      ) : (
        <p className="empty-state">
          {recherche ? `Aucun étudiant ne correspond à « ${recherche} ».` : "Aucun étudiant pour le moment."}
        </p>
      )}
    </section>
  );
}

export default Etudiants;
