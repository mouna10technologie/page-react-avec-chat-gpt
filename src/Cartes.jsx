import "./Cartes.css";

function Cartes({ image, titre, description, prix }) {
  return (
    <div className="div_carte">
      <img src={image} alt={titre} width="280" height="280" />
      <h2>{titre}</h2>
      <p>{description}</p>
      <p className="prix">Prix : {prix}</p>
    </div>
  );
}

export default Cartes;
