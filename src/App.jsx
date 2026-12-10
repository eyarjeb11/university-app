import { useState } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard.jsx";

// 1. Les imports mte3 el tsawer mte3ek (kifma fil fichier)
import student1Img from "./assets/image.png";
import student2Img from "./assets/student2.png";
import student3Img from "./assets/student3.png";

function App() {
  // 2. El liste des étudiants
  const [etudiants, setEtudiants] = useState([
    {
      prenom: "eya",
      nom: "rjeb",
      email: "eyarjeb1@gmail.com",
      telephone: "+216 99 999 999",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: student1Img, 
    },
    {
      prenom: "Sarra",
      nom: "Trabelsi",
      email: "sarra.trabelsi@gmail.com",
      telephone: "+216 22 345 678",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Tunis",
      image: student2Img, 
    },
    {
      prenom: "Mariem",
      nom: "Khalfallah",
      email: "mariem.khalfallah@gmail.com",
      telephone: "+216 27 567 890",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Sousse",
      image: student3Img, 
    },
  ]);

  // 3. El filtre
  const [filiereFiltre, setFiliereFiltre] = useState("Toutes");

  // 4. Ajouter
  function ajouterEtudiant() {
    const nouvelEtudiant = {
      nom: "Ben Salem",
      prenom: "Yassine",
      email: `yassine.${Date.now()}@gmail.com`,
      telephone: "+216 44 444 444",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 1",
      ville: "Sfax",
      image: student1Img, // <-- Sal7na houni
    };
    setEtudiants([...etudiants, nouvelEtudiant]);
  }

  // 5. Supprimer
  function supprimerEtudiant(email) {
    const nouvelleListe = etudiants.filter((e) => e.email !== email);
    setEtudiants(nouvelleListe);
  }

  // 6. Modifier (elli zedneha bch nkamlou el TP3)
  function modifierEtudiant(email) {
    const etudiantAModifier = etudiants.find((e) => e.email === email);
    if (!etudiantAModifier) return;

    const nouveauPrenom = prompt("Nouveau prénom :", etudiantAModifier.prenom);
    if (nouveauPrenom === null) return;

    const nouveauNom = prompt("Nouveau nom :", etudiantAModifier.nom);
    if (nouveauNom === null) return;

    const nouveauTelephone = prompt("Nouveau téléphone :", etudiantAModifier.telephone);
    if (nouveauTelephone === null) return;

    const nouvelleVille = prompt("Nouvelle ville :", etudiantAModifier.ville);
    if (nouvelleVille === null) return;

    const etudiantModifie = {
      ...etudiantAModifier,
      prenom: nouveauPrenom || etudiantAModifier.prenom,
      nom: nouveauNom || etudiantAModifier.nom,
      telephone: nouveauTelephone || etudiantAModifier.telephone,
      ville: nouvelleVille || etudiantAModifier.ville,
    };

    const nouvelleListe = etudiants.map((e) =>
      e.email === email ? etudiantModifie : e
    );
    setEtudiants(nouvelleListe);
  }

  // 7. Affichage m3a filtre
  const etudiantsAAfficher =
    filiereFiltre === "Toutes"
      ? etudiants
      : etudiants.filter((e) => e.filiere === filiereFiltre);

  return (
    <div className="container">
      <div className="actions">
        <button onClick={ajouterEtudiant} className="btn-add">
          Ajouter un étudiant
        </button>

        <select
          value={filiereFiltre}
          onChange={(e) => setFiliereFiltre(e.target.value)}
          className="select-filiere"
        >
          <option value="Toutes">Toutes les filières</option>
          <option value="Génie Logiciel et Systèmes d'Information">
            Génie Logiciel et Systèmes d'Information
          </option>
          <option value="Génie Informatique">Génie Informatique</option>
        </select>
      </div>

      <div className="cards-container">
        {etudiantsAAfficher.map((etudiant) => (
          <StudentCard
            key={etudiant.email}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onDelete={supprimerEtudiant}
            onModifier={modifierEtudiant} // <-- Zidna hadha bch el bouton Modifier yekhdem
          />
        ))}
      </div>
    </div>
  );
}

export default App;