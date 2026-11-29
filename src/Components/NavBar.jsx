import React from "react";
import logo from "../Assests/logo.jpg";
import { Link } from "react-router-dom";
import "../Assests/NavBar.css";

const NavBar = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="navbar">
      <Link to="/">
        <img src={logo} height={50} alt="logo" />
      </Link>

      <div className="rightSide">
        <Link to="/">home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Services">Services</Link>
        <Link to="/MedicalHub">MedicalHub</Link>
        <button type="button" onClick={toggleTheme}>
          {theme === "light" ? "Dark Theme" : "Light Theme"}
        </button>
      </div>
    </div>
  );
};

export default NavBar;