import React from "react";
import "./Signup.css";
import { Link } from "react-router-dom";
function Signup() {
  return (
    <div className="sign-in">
      <form>
        <h1>Sign - Up</h1>
        <div className="form-control">
          <input type="text" placeholder="username" />
        </div>
        <div className="form-control">
          <input type="text" placeholder="email id" />
        </div>
        <div className="form-control">
          <input type="password" placeholder="create password" />
        </div>

        <div className="form-control">
          <input type="text" placeholder="city" />
        </div>
        <div className="form-control">
          <select>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="form-control">
          <button type="button">Sign Up</button>
        </div>

        <Link style={{ color: "white", textDecoration: "none" }} to="/signin">
          Switch to Signin Page
        </Link>
      </form>
    </div>
  );
}

export default Signup;
