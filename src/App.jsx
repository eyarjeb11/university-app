import "./App.css";
import image from "./assets/image.png"
function App(){
  return(
  <div>
    <img src={image}alt="photo de l'étudiant"  className ="profil-etudiant"/>
    <h1> Fiche étudiant </h1>
    <p><strong>Nom & Prénom:</strong>eya rjeb</p>
    <p><strong>Email:</strong>eyarjeb1@gmail.com</p> 
    <p><strong>Télephone:</strong>2407314</p>
    <p><strong>Filière:</strong>Génie logiciel et systèmes d'information</p>
                   <p><strong>Année d'etude:</strong></p>
                   <p><strong>Groupe:</strong>GLSI2</p>
                   <p><strong>ville:</strong>MAHDIA</p>
                   <a href="mailto:eyarjeb1@gmail.com">contacter</a>
</div>
  );
}
export default App;