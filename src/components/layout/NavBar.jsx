import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCurrentUser, removeSession } from "../../api/session";

export default function NavBar() {
  const user = useCurrentUser();
  const navigate = useNavigate();

  function logout() {
    removeSession();
    navigate("/login");
  }

  return (
    <header className="figma-header sticky-top">
      <div className="container-fluid d-flex align-items-center justify-content-between">
        
        <Link to="/discover" className="figma-logo">
          Gamble like a Boss
        </Link>

        
        <div className="d-flex align-items-center gap-3">
          
          <nav className="d-flex gap-3">
            <NavLink to="/discover" className="figma-nav">
              Discover
            </NavLink>
            <NavLink to="/about" className="figma-nav">
              About
            </NavLink>
          </nav>

          
          <Link
            to={user ? "/create" : "/login"}
            className="btn figma-btn-create"
          >
            Create
          </Link>

          
          {user ? (
            <div className="dropdown">
              <button
                className="btn figma-user-btn dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="d-flex flex-column align-items-start">
                  <span className="figma-user-name">{user.username}</span>
                  <span className="figma-user-balance">
                    {user.balance ?? 0} CHF
                  </span>
                </div>
              </button>

              <ul className="dropdown-menu dropdown-menu-end figma-dropdown">
                <li>
                  <span className="dropdown-item-text">
                    <b>{user.username}</b>
                    <br />
                    Balance: <b>{user.balance ?? 0} CHF</b>
                  </span>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item" to="/discover">
                    Discover
                  </Link>
                </li>

                <li>
                  <button className="dropdown-item text-danger" onClick={logout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline-light">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
