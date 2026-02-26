import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../../pages/home/Home.jsx";
import Products from "../../pages/products/Products.jsx";
import Signin from "../../pages/sign-in/Signin.jsx";
import Signup from "../../pages/sign-up/Signup.jsx";
function Routing() {
  return (
    <Routes>
      <Route path={"/"} element={<Home />} />
      <Route path={"/profile"} element={<div>Profile Component</div>} />
      <Route path={"/products"} element={<Products />} />
      <Route path={"/contactus"} element={<div>ContactUs</div>} />
      <Route path={"/signin"} element={<Signin />} />
      <Route path={"/signup"} element={<Signup />} />
    </Routes>
  );
}

export default Routing;
