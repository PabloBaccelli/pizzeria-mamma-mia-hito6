import "../../styles/card.css";
import { Link } from "react-router-dom";

const CardPizza = ({ id, name, price, ingredients, img }) => {
  return (
    <div className="card">
      <img src={img} alt={name} />

      <h2>{name}</h2>

      <ul>
        {ingredients.map((ing, index) => (
          <li key={index}>🍕 {ing}</li>
        ))}
      </ul>

      <p>${price.toLocaleString()}</p>

      <div className="card-buttons">
        <Link to={`/pizza/${id}`}>
          <button>Ver más 👀</button>
        </Link>

        <button>Añadir 🛒</button>
      </div>
    </div>
  );
};

export default CardPizza;