import { useState } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import StudentForm from "./components/StudentForm.jsx"; // Jdid

import student1Img from "./assets/image.png";
import student2Img from "./assets/student2.png";
import student3Img from "./assets/student3.png";

function App() {
  const [etudiants, setEtudiants] = useState([
    {
      prenom: "Slim",
      nom: "Boubaker",
      email: "slimboubaker@gmail.com",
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

  const [filiereFiltre, setFiliereFiltre] = useState("Toutes");

  // === Fonction tekhdhem b formulaire ===
  function ajouterEtudiant(nouvelEtudiant) {
    // Nzidou des données zeydin (image par défaut)
    const etudiantAvecImage = {
      ...nouvelEtudiant,
      image: student1Img, // Tnajjem tbeddelha b image par défaut
    };
    setEtudiants([...etudiants, etudiantAvecImage]);
  }

  function supprimerEtudiant(email) {
    const nouvelleListe = etudiants.filter((e) => e.email !== email);
    setEtudiants(nouvelleListe);
  }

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

  const etudiantsAAfficher =
    filiereFiltre === "Toutes"
      ? etudiants
      : etudiants.filter((e) => e.filiere === filiereFiltre);

  return (
    <div className="container">
      {/* StudentForm m3a onAdd */}
      <StudentForm onAdd={ajouterEtudiant} />

      <div className="actions">
        <select value={filiereFiltre} onChange={(e) => setFiliereFiltre(e.target.value)} className="select-filiere">
          <option value="Toutes">Toutes les filières</option>
          <option value="Génie Logiciel et Systèmes d'Information">Génie Logiciel et Systèmes d'Information</option>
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
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </div>
  );
}

export default App;