import { useEffect, useState } from "react";

import { useSistema } from "../../context/SistemaContext";
import ProductosRows from "../../components/Rows/ProductosRows";
import { useNavigate } from "react-router-dom";
import VolverNavegacion from "../../components/Rows/VolverNavegacion.jsx";
import SearchBar from "../../components/Buscador/SearchBar.jsx";

function ProductosPage() {
  const { getProductos, productos } = useSistema();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getProductos();
  }, []);


  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredProducto = productos.filter((producto) =>
    producto.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="top-container">
        <VolverNavegacion link="/" name="Home"/>
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} placeholder="Buscar productos..." />
        <button className="btn btn-create" onClick={(ev) => navigate("/createProductos")}>
          Crear Producto
        </button>
      </div>
      <div className="table-box">
        <ProductosRows header={true} producto={null} />
        {filteredProducto.map((producto) => (
          <ProductosRows
            header={false}
            producto={producto}
            key={producto.id}
          />
        ))}
      </div>
    </>
  );
}

export default ProductosPage;
