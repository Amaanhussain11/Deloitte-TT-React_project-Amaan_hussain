import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
const { useNavigate } = require("react-router-dom");

// import ProductDetailsPage from "../../Pages/ProductDetailsPage";

const Navbar = () => {
  const [isloggedin, setIsloggedin] = useState(false);
  const navigate = useNavigate();
  const onclickHandler = () => {
    if (localStorage.getItem("token")) {
      localStorage.removeItem("token");
      setIsloggedin(false);
    } else {
      navigate("/login");
    }
  };
  useEffect(() => {
    let token = localStorage.getItem("token");
    if (token) {
      setIsloggedin(true);
    } else {
      setIsloggedin(false);
    }
  }, [isloggedin]);
  return (
    <>
      <nav class=" text-light navbar navbar-expand-lg  bg-dark ">
        <a class="navbar-brand" href="#">
          EShop
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav mr-auto">
            <li class="nav-item active">
              <Link class="nav-link" to="/">
                Home <span class="sr-only">(current)</span>
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/products">
                Products
              </Link>
            </li>
            <li class="nav-item active">
              <Link class="nav-link" to="/about">
                About Us <span class="sr-only">(current)</span>
              </Link>
            </li>
            <li class="nav-item active">
              <Link class="nav-link" to="/contact">
                Contact Us <span class="sr-only">(current)</span>
              </Link>
            </li>

            <li class="nav-item active">
              <Link class="nav-link" to="/login">
                Login/Register <span class="sr-only">(current)</span>
              </Link>
            </li>
          </ul>
          {isloggedin ? (
            <button className="btn btn-danger" onClick={onclickHandler}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </nav>
    </>
  );
};
export default Navbar;
