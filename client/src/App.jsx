import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { SistemaProvider } from "./context/SistemaContext";

import "./App.css";

import RegisterPage from "./pages/auth/RegisterPage";
import LoginPage from "./pages/auth/LoginPage";
import Home from "./pages/dashboard/Home";
import ProtectedRoute from "./ProtectedRoute";
import Navbar from "./components/Navbar/Navbar";
import Logout from "./pages/auth/Logout";
import IngredientesPage from "./pages/dashboard/IngredientesPage";
import IngredientesFormPage from "./pages/dashboard/IngredientesFormPage";
import ProductosPage from "./pages/dashboard/ProductosPage";
import ProductosFormPage from "./pages/dashboard/ProductosFormPage";
import ProductoIngredientesPage from "./pages/dashboard/ProductoIngredientesPage";
import IngredientesSelectPage from "./pages/dashboard/IngredientesSelectPage";

function App() {
  return (
    <AuthProvider>
      <SistemaProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="logout" element={<Logout />}></Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/ingredientes" element={<IngredientesPage />} />
              <Route path="/createIngrediente" element={<IngredientesFormPage />} />
              <Route path="/updateIngrediente/:id" element={<IngredientesFormPage />} />
              <Route path="/productos" element={<ProductosPage />}/>
              <Route path="/createProductos" element={<ProductosFormPage />}/>
              <Route path="/createProducto" element={<ProductosFormPage />}/>
              <Route path="/updateproducto/:id" element={<ProductosFormPage />} />
              <Route path="/recetas" element={<div style={{textAlign: 'center', marginTop: '10vh', color: 'white'}}><h2>Recetas - Próximamente</h2></div>} />
              <Route path="/getIngredientes/:id" element={<ProductoIngredientesPage />} />
              <Route path="/selectIngredientes/:id" element={<IngredientesSelectPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SistemaProvider>
    </AuthProvider>
  );
}

export default App;
