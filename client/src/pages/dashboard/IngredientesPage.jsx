// IngredientesPage.jsx
import React, { useEffect, useState } from "react";
import { useSistema } from "../../context/SistemaContext";

import IngredientesRows from "../../components/Rows/IngredientesRows.jsx";
import { useNavigate } from "react-router-dom";
import VolverNavegacion from "../../components/Rows/VolverNavegacion.jsx";
import SearchBar from "../../components/Buscador/SearchBar.jsx";

function IngredientesPage() {
  const { getIngredientes, ingredientes } = useSistema();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getIngredientes();
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredIngredientes = ingredientes.filter((ingrediente) =>
    ingrediente.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  filteredIngredientes.sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
  
    if (nameA < nameB) {
      return -1;
    }
    if (nameA > nameB) {
      return 1;
    }
    return 0;
  });

  return (
    <>
      <div className="top-container">
        <VolverNavegacion link="/" name="Home" />
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} placeholder="Buscar ingredientes..." />
        <button className="btn btn-create" onClick={(ev) => navigate("/createIngrediente")}>
          Crear Ingrediente
        </button>
      </div>

      <div className="table-box">
        <IngredientesRows header={true} ingrediente={null} />

        {filteredIngredientes.map((ingrediente) => (
          <IngredientesRows
            header={false}
            ingrediente={ingrediente}
            key={ingrediente._id}
          />
        ))}

      </div>
    </>
  );
}

export default IngredientesPage;
