import { useState } from "react";

function StudentCard(props) {
  // Hada howa l'état bch n'affichiw wala nkhaffiw les coordonnées mte3 KOL étudiant wa7dou
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="card">
      <img
        src={props.image}
        alt={`Photo de ${props.prenom}`}
        className="student-img"
      />

      <h1>Fiche étudiant</h1>
      <p>
        <strong>Nom & Prénom :</strong> {props.prenom} {props.nom}
      </p>

      {/* Bouton bch n'affichiw wala nkhaffiw */}
      <button
        className="btn-toggle"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Masquer les coordonnées" : "Afficher les coordonnées"}
      </button>

      {/* Affichage conditionnel : ken showDetails true, n'affichiw les détails */}
      {showDetails && (
        <div className="details">
          <p>
            <strong>Email :</strong> {props.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {props.telephone}
          </p>
          <p>
            <strong>Filière :</strong> {props.filiere}
          </p>
          <p>
            <strong>Année d'étude :</strong> {props.anneeEtude}
          </p>
          <p>
            <strong>Groupe :</strong> {props.groupe}
          </p>
          <p>
            <strong>Ville :</strong> {props.ville}
          </p>
        </div>
      )}

      <button className="btn-contact">Contacter</button>

      {/* Bouton supprimer */}
      <button
        className="btn-delete"
        onClick={() => props.onDelete(props.email)}
      >
        Supprimer
      </button>
    </div>
  );
}

export default StudentCard;