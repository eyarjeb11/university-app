import { useState } from "react";
import "./StudentForm.css";

function StudentForm({ onAdd }) {
  // N7ottou state bch nsuivriw kol champ
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    filiere: "",
    anneeEtude: "",
    groupe: "",
    ville: "",
  });

  // Ken utilisateur ykattab, nbadlou el champ elli ykattab fih
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Ken ysajjel (Submit)
  const handleSubmit = (e) => {
    e.preventDefault(); // Bch ma t3awed tchargi el page
    // Nzidou l'étudiant fil liste mte3 App
    onAdd(formData);
    // N'netfou el formulaire
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      filiere: "",
      anneeEtude: "",
      groupe: "",
      ville: "",
    });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Ajouter un étudiant</h2>

      <div className="form-group">
        <label htmlFor="nom">Nom :</label>
        <input type="text" id="nom" name="nom" value={formData.nom} onChange={handleChange} required placeholder="Saisir le nom" />
      </div>

      <div className="form-group">
        <label htmlFor="prenom">Prénom :</label>
        <input type="text" id="prenom" name="prenom" value={formData.prenom} onChange={handleChange} required placeholder="Saisir le prénom" />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email :</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="exemple@email.com" />
      </div>

      <div className="form-group">
        <label htmlFor="telephone">Téléphone :</label>
        <input type="tel" id="telephone" name="telephone" value={formData.telephone} onChange={handleChange} required placeholder="+216 99 999 999" />
      </div>

      <div className="form-group">
        <label htmlFor="filiere">Filière :</label>
        <select id="filiere" name="filiere" value={formData.filiere} onChange={handleChange} required>
          <option value="">Choisir une filière</option>
          <option value="Génie Logiciel et Systèmes d'Information">Génie Logiciel et Systèmes d'Information</option>
          <option value="Génie Informatique">Génie Informatique</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="anneeEtude">Année d'étude :</label>
        <input type="text" id="anneeEtude" name="anneeEtude" value={formData.anneeEtude} onChange={handleChange} required placeholder="ex: 2ème année" />
      </div>

      <div className="form-group">
        <label htmlFor="groupe">Groupe :</label>
        <input type="text" id="groupe" name="groupe" value={formData.groupe} onChange={handleChange} required placeholder="ex: GLSI 2" />
      </div>

      <div className="form-group">
        <label htmlFor="ville">Ville :</label>
        <input type="text" id="ville" name="ville" value={formData.ville} onChange={handleChange} required placeholder="ex: Mahdia" />
      </div>

      <button type="submit" className="btn-submit">Ajouter</button>
    </form>
  );
}

export default StudentForm;