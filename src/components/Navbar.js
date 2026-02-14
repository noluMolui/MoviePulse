import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    
    navigate(`/?search=${encodeURIComponent(trimmedQuery)}`);

    
    setQuery("");
  };

  return (
    <nav className="navbar">
      
      <div className="navbar-left">
        <h1 className="logo" onClick={() => navigate("/")}>
          🎬 MoviePulse
        </h1>
      </div>

      
      <form className="search-form" onSubmit={handleSearch}>
        <input
          className="search-input"
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      
      <div className="navbar-right">
        <button
          className="favorites-btn"
          onClick={() => navigate("/favorites")}
        >
          Favorites
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

