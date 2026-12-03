"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAlert } from "@/context/alert/AlertContext";
import "./BootstrapClient";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { showAlert } = useAlert();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(Boolean(token));
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    showAlert("Logged out successfully", "success");
    setTimeout(() => {
      router.push("/login");
    }, 150);
  };

  const getLinkStyle = (path) => {
    const isActive = pathname === path;
    return {
      color: isActive ? "#ffffff" : "#adb5bd",
      textDecoration: "none",
      fontWeight: isActive ? "600" : "normal",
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
          <div className="offcanvas-body align-items-md-center">
            <ul className="navbar-nav me-auto mb-3 mb-md-0 gap-3">
              <li className="nav-item">
                <Link className="nav-link" href="/" style={getLinkStyle("/")}>
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link"
                  href="/about"
                  style={getLinkStyle("/about")}
                >
                  About
                </Link>
              </li>
            </ul>

            {/* Auth Buttons */}
            <div className="d-flex gap-2">
              {isLoggedIn ? (
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link href="/login" className="btn btn-primary btn-sm">
                    Login
                  </Link>
                  <Link href="/signup" className="btn btn-outline-light btn-sm">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;