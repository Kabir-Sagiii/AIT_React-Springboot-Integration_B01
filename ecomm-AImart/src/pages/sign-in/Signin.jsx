import React from "react";
import "./Signin.css";
import { Link } from "react-router-dom";
function Signin() {
  return (
    <div className="sign-in">
      <form>
        <h1>Sign - In</h1>
        <div className="form-control">
          <input type="text" placeholder="email id / username / phone number" />
        </div>
        <div className="form-control">
          <input type="password" placeholder="password" />
        </div>
        <div className="form-control">
          <button type="button">Sign In</button>
        </div>

        <Link style={{ color: "white", textDecoration: "none" }} to="/signup">
          Switch to Signup Page
        </Link>
      </form>
    </div>
  );
}

export default Signin;
