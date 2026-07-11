import "./index.css";
import { useAuth } from "../../context/AuthContext.jsx"


function Navbar() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container__navbar">
      <nav className="navbar">
        <span>
          <a href="/">React Login App</a>
        </span>
        <ul className="items__navbar">
          {!isAuthenticated ? (
            <>
              <li>
                <a href="/register">Sign Up</a>
              </li>
              <li>
                <a href="/login">Sign In</a>
              </li>
            </>
          ) : (
            <>
              <li><a href="/ingredientes">Ingredientes</a></li>
              <li><a href="/productos">Productos</a></li>
              <li><a href="/recetas">Recetas</a></li>
              <li><a href="/logout" style={{color: '#fca5a5'}}>Log Out</a></li>
            </>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
