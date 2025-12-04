import React from "react";
import logo from "../assets/image/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="" />
        </div>
        <div className="navcenter">
          <h1>Visit Nepal</h1>
        </div>
        <div className="menu">
          <ul className="nav-links">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/About">About</NavLink>
            </li>
            <li>
              <NavLink to="/Contact"> Contact</NavLink>
            </li>
          </ul>
        </div>
        <div className="btn">
          <button
            onClick={() => {
              navigate("/Signup");
            }}
          >
            Signup
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
