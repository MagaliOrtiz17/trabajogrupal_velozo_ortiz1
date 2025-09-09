import arrays from "../../static/Arrays";
import "./Productos.css";

function Productos() {
  return (
    <div className="contenedor_productos">
      {arrays.map((i) => (
        <div className="tarjetas" key={i.Codigo}>
          <img src={i.imagen} alt={i.Nombre} />
          <h1>{i.Nombre}</h1>
          <p>{i.descripcion}</p>
          <p><strong>Código:</strong> {i.Codigo}</p>
          <button>Agregar al Carrito</button>
        </div>
      ))}
    </div>
  );
}

export default Productos;
