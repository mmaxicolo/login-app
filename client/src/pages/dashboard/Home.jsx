import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

function Home() {
  const { isAuthenticated, loading } = useAuth();

  if (loading)
    return (
      <section className="presentation">
        <h1 style={{color: 'white', textAlign: 'center'}}>Cargando...</h1>
      </section>
    );

  return (
    <>
      {isAuthenticated ? (
        <div className="container">
          <section className="presentation" style={{ marginBottom: '2rem' }}>
            <h1>Bienvenido a tu Dashboard</h1>
            <p>Gestiona tus recursos desde aquí.</p>
          </section>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div className="table-box" style={{ margin: '0', padding: '2rem', width: '280px', textAlign: 'center', cursor: 'pointer' }} onClick={() => window.location.href='/ingredientes'}>
              <h2 style={{fontSize: '1.5rem', marginBottom: '1rem', color: '#a78bfa'}}>🍅 Ingredientes</h2>
              <p>Agrega, edita y elimina tus ingredientes.</p>
              <button className="btn" style={{marginTop:'1.5rem'}} onClick={(e) => {e.stopPropagation(); window.location.href='/ingredientes'}}>Ver Ingredientes</button>
            </div>
            <div className="table-box" style={{ margin: '0', padding: '2rem', width: '280px', textAlign: 'center', cursor: 'pointer' }} onClick={() => window.location.href='/productos'}>
              <h2 style={{fontSize: '1.5rem', marginBottom: '1rem', color: '#f472b6'}}>🍔 Productos</h2>
              <p>Maneja tu base de datos de productos finales.</p>
              <button className="btn" style={{marginTop:'1.5rem'}} onClick={(e) => {e.stopPropagation(); window.location.href='/productos'}}>Ver Productos</button>
            </div>
            <div className="table-box" style={{ margin: '0', padding: '2rem', width: '280px', textAlign: 'center', opacity: 0.7 }}>
              <h2 style={{fontSize: '1.5rem', marginBottom: '1rem', color: '#94a3b8'}}>📖 Recetas</h2>
              <p>Módulo de recetas próximamente disponible.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="container">
          <section className="presentation">
            <h1>Crea Tus Propias Recetas</h1>
            <p>
              Para agregar tus ingredientes y crear tus recetas registrate en
              nuestra pagina.
            </p>
          </section>
        </div>
      )}
    </>
  );
}

export default Home;
