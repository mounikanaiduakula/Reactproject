import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Job Portal</h2>
      <div>
        <Link to="/">Jobs</Link>
        <Link to="/add">Post Job</Link>
      </div>
    </nav>
  );
}

export default Navbar;