import { UserContext } from "./UserContext";
import { useContext } from "react";

export default function Results({ element, artwork }) {
  const { name } = useContext(UserContext);
  console.log(artwork);

  return (
    <div className="results-container">
      <p>
        ¡Felicidades <strong>{name}</strong>! Tu superhéroe es: <strong>{element}</strong>
      </p>

      {artwork && artwork.image ? (
        <div className="artwork">
          <h2>{artwork.name}</h2>
          <img 
            src={artwork.image?.url} 
            alt={artwork.biography?.aliases?.[0] || artwork.name} 
          />
        </div>
      ) : (
        <div>
          <div className="loading"></div>
          <p>Cargando tu superhéroe...</p>
        </div>
      )}
    </div>
  );
}
