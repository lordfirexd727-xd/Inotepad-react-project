
"use client";

import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-md bg-light">
      <div className="container-fluid">

        <Link className="navbar-brand" href="/">
          Navbar
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#navbarDrawer"
          aria-controls="navbarDrawer"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Right Side Drawer */}
        <div
          className="offcanvas offcanvas-end"
          tabIndex="-1"
          id="navbarDrawer"
          aria-labelledby="navbarDrawerLabel"
        >
          {/* Header */}
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="navbarDrawerLabel">
              Menu
            </h5>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>

          {/* Body */}
          <div className="offcanvas-body">

            <ul className="navbar-nav me-auto mb-3 mb-md-0">

              {/* Home */}
              <li className="nav-item">
                <Link className="nav-link active" href="/">
                  Home
                </Link>
              </li>

              {/* Link */}
              <li className="nav-item">
                <Link className="nav-link" href="/about">
                  About
                </Link>
              </li>

              {/* Disabled */}
              <li className="nav-item">
                <span
                  className="nav-link disabled"
                  aria-disabled="true"
                >
                  Disabled
                </span>
              </li>

            </ul>

            {/* Search */}


          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
