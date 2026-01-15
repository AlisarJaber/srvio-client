import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "../myCss.css"
import "../myCss2.css"

const Navigation = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const searchParams = new URLSearchParams(location.search)
  const [search, setSearch] = useState(searchParams.get("search") || "")

  const handleSearch = (e) => {
    const value = e.target.value
    setSearch(value);
    navigate(`/?search=${value}`)
  }
  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;
    await logout()
    navigate("/login")
  }

  return (
        <nav className="navbar">
      <div className="navbar-inner">
        <div className="logo-container">
          <img
            src="https://static.vecteezy.com/system/resources/previews/025/919/730/non_2x/service-tools-flat-icon-cogwheel-with-wrench-symbol-logo-illustration-business-concept-simple-flat-pictogram-on-isolated-background-vector.jpg"
            alt="Logo"
            className="logo-img"
          />
          <span className="logo-text">Servio</span>
        </div>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
        <div className="nav-links">
          <Link to="/">All products</Link>
          <Link to="/users/signup">Sign up</Link>
          <Link to="/login">Login</Link>

          {user && (
            <>
              <span className="hello-user">Hello, {user.FirstName}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;





