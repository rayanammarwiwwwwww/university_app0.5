import { useState } from "react";
import "./StudentForm.css";

const annees = ["1ère année", "2ème année", "3ème année"];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function StudentForm({ onAjouterEtudiant, etudiantAModifier, onModifierEtudiant, onAnnuler }) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");
  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }
    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }
    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!emailRegex.test(email.trim())) {
      nouvellesErreurs.email = "Le format de l'email n'est pas valide";
    }
    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    }
    if (!filiere) {
      nouvellesErreurs.filiere = "Choisissez une filière";
    }
    if (!anneeEtude) {
      nouvellesErreurs.anneeEtude = "Choisissez une année d'étude";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleImage(e) {
    const fichier = e.target.files[0];
    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    const nouvelEtudiant = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere,
      anneeEtude,
      groupe: groupe.trim(),
      ville: ville.trim(),
      image,
    };

    if (etudiantAModifier) {
      onModifierEtudiant({ ...etudiantAModifier, ...nouvelEtudiant });
    } else {
      onAjouterEtudiant(nouvelEtudiant);
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2 className="student-form-title">
        {etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}
      </h2>

      <div className="student-form-grid">
        <div className="student-form-field">
          <label htmlFor="nom">Nom</label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className={erreurs.nom ? "has-error" : ""}
            required
          />
          {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
        </div>

        <div className="student-form-field">
          <label htmlFor="prenom">Prénom</label>
          <input
            type="text"
            id="prenom"
            name="prenom"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            className={erreurs.prenom ? "has-error" : ""}
            required
          />
          {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
        </div>

        <div className="student-form-field">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="exemple@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={erreurs.email ? "has-error" : ""}
            required
          />
          {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
        </div>

        <div className="student-form-field">
          <label htmlFor="telephone">Téléphone</label>
          <input
            type="tel"
            id="telephone"
            name="telephone"
            placeholder="+216 12 345 678"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            className={erreurs.telephone ? "has-error" : ""}
            required
          />
          {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
        </div>

        <div className="student-form-field">
          <label htmlFor="filiere">Filière</label>
          <select
            id="filiere"
            name="filiere"
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
            className={erreurs.filiere ? "has-error" : ""}
            required
          >
            <option value="">Choisir une filière</option>
            <option value="GLSI">GLSI</option>
            <option value="DSI">DSI</option>
            <option value="RSI">RSI</option>
            <option value="LCS">LCS</option>
          </select>
          {erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}
        </div>

        <div className="student-form-field">
          <label htmlFor="anneeEtude">Année d'étude</label>
          <select
            id="anneeEtude"
            name="anneeEtude"
            value={anneeEtude}
            onChange={(e) => setAnneeEtude(e.target.value)}
            className={erreurs.anneeEtude ? "has-error" : ""}
            required
          >
            <option value="">Choisir une année</option>
            {annees.map((annee) => (
              <option key={annee} value={annee}>
                {annee}
              </option>
            ))}
          </select>
          {erreurs.anneeEtude && <p className="error-msg">{erreurs.anneeEtude}</p>}
        </div>

        <div className="student-form-field">
          <label htmlFor="groupe">Groupe</label>
          <input
            type="text"
            id="groupe"
            name="groupe"
            placeholder="GLSIA"
            value={groupe}
            onChange={(e) => setGroupe(e.target.value)}
          />
        </div>

        <div className="student-form-field">
          <label htmlFor="ville">Ville</label>
          <input
            type="text"
            id="ville"
            name="ville"
            value={ville}
            onChange={(e) => setVille(e.target.value)}
          />
        </div>

        <div className="student-form-field">
          <label htmlFor="image">Image</label>
          <input type="file" id="image" name="image" accept="image/*" onChange={handleImage} />
        </div>

        {image && (
          <div className="student-form-preview">
            <img src={image} alt="Aperçu" />
          </div>
        )}
      </div>

      <div className="student-form-actions">
        <button type="button" className="student-form-cancel" onClick={onAnnuler}>
          Annuler
        </button>
        <button type="submit" className="student-form-submit">
          {etudiantAModifier ? "Modifier" : "Ajouter"}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
