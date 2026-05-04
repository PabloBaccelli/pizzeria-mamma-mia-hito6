import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const Pizza = () => {
  const { id } = useParams(); // obtiene el id desde la URL

  const [pizza, setPizza] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getPizza = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/pizzas/${id}`
        );

        if (!res.ok) throw new Error("Error en la respuesta");

        const data = await res.json();
        setPizza(data);
      } catch (err) {
        console.error("Error al obtener pizza:", err);
        setError(true);
      }
    };

    getPizza();
  }, [id]);

  // ❌ error
  if (error) return <p>Error al cargar la pizza</p>;

  // ⏳ loading
  if (!pizza) return <p>Cargando pizza...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <img
        src={pizza.img}
        alt={pizza.name}
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h2 style={{ marginTop: "20px" }}>{pizza.name}</h2>

      <p>{pizza.desc}</p>

      <h3>Ingredientes:</h3>
      <ul>
        {pizza.ingredients.map((ing) => (
          <li key={ing}>🍕 {ing}</li>
        ))}
      </ul>

      <h3>${pizza.price.toLocaleString()}</h3>

      <button style={{ marginTop: "10px" }}>
        Añadir 🛒
      </button>
    </div>
  );
};

export default Pizza;