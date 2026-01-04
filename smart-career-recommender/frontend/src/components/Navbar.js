import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#222", color: "white" }}>
      <Link to="/" style={{ marginRight: "20px", color: "white" }}>
        Home
      </Link>
      <Link to="/career" style={{ marginRight: "20px", color: "white" }}>
        Career Recommender
      </Link>
    </nav>
  );
}

export default Navbar;
