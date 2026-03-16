import React from "react";

const Header = () => {
  return (
    <>
      <header className="bg-dark text-light py-5">
        <div className="container text-center">
          <h1 className="display-4 font-weight-bold">
            Welcome to Our Store
          </h1>
          <p className="lead mt-3">
            Discover the best products at unbeatable prices.
          </p>

          <div className="mt-4">
            <a href="/products" className="btn btn-primary btn-lg mr-3">
              Shop Now
            </a>
            <a href="/categories" className="btn btn-outline-light btn-lg">
              Explore Categories
            </a>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;