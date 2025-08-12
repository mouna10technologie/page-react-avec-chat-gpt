import Cartes from "./Cartes";
import "./Conteneur.css";

function Conteneur({ container }) {
  return (
    <div className="div_conteneur">
      {container.map((valeur, index) => (
        <Cartes
          key={index}
          image={valeur.image}
          titre={valeur.titre}
          description={valeur.description}
          prix={valeur.prix}
        />
      ))}
    </div>
  );
}

export default Conteneur;
