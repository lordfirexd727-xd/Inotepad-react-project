"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  // Function jo active link ko white aur baaki links ko gray rakhega
  const getLinkStyle = (path) => {
    const isActive = pathname === path;
    return {
      color: isActive ? '#ffffff' : '#adb5bd', // Active hone par white, warna gray
      textDecoration: 'none',
      fontWeight: isActive ? '600' : 'normal',
    };
  };

  return (
    <nav className="navbar navbar-expand-md bg-dark navbar-dark px-3">
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold" href="/">
          INotepad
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
          className="offcanvas offcanvas-end text-bg-dark"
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
              className="btn-close btn-close-white"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>

          {/* Body */}
          <div className="offcanvas-body">
            <ul className="navbar-nav ms-auto mb-3 mb-md-0 gap-3">

              {/* Home */}
              <li className="nav-item">
                <Link 
                  className="nav-link" 
                  href="/" 
                  style={getLinkStyle('/')}
                >
                  Home
                </Link>
              </li>

              {/* About */}
              <li className="nav-item">
                <Link 
                  className="nav-link" 
                  href="/about" 
                  style={getLinkStyle('/about')}
                >
                  About
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;