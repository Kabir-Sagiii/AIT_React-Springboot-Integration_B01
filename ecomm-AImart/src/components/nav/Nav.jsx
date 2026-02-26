import React from "react";
import "./Nav.css";
import { Link } from "react-router-dom";
function Nav() {
  return (
    <div className="nav">
      <Link to="/">Home</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/products">Products</Link>
      <Link to="/contactus">Contact Us</Link>
      <Link to="/signin">SignIn</Link>
      <Link to="/signup">SignUp</Link>
    </div>
  );
}

export default Nav;
