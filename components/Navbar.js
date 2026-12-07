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
  const host =
    process.env.NEXT_PUBLIC_API_URL ||
    "https://inotepad-react-project-1.onrender.com";

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [loginHistory, setLoginHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(Boolean(token));
    if (!token) {
      setUserInfo(null);
      setLoginHistory([]);
    }
  }, [pathname]);

  const fetchLoginHistory = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setLoadingHistory(true);
    try {
      const response = await fetch(`${host}/api/auth/Getuser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });

      const rawText = await response.text();
      let data = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (!response.ok) {
        showAlert(data.error || "Failed to load login history", "danger");
        return;
      }

      setUserInfo(data.user || null);
      setLoginHistory(Array.isArray(data.user?.loginHistory) ? data.user.loginHistory : []);
    } catch {
      showAlert("Unable to reach server for login history", "danger");
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUserInfo(null);
    setLoginHistory([]);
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
    <>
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
              <div className="d-flex gap-2 flex-wrap">
                {isLoggedIn ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-outline-info btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#loginHistoryModal"
                      onClick={fetchLoginHistory}
                    >
                      Login History
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-light btn-sm"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="btn btn-primary btn-sm">
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="btn btn-outline-light btn-sm"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Login History Modal */}
      <div
        className="modal fade"
        id="loginHistoryModal"
        tabIndex="-1"
        aria-labelledby="loginHistoryModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark text-light border-secondary">
            <div className="modal-header border-secondary">
              <h5 className="modal-title" id="loginHistoryModalLabel">
                Recent Login History
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              {userInfo && (
                <div className="mb-3 small text-secondary">
                  Signed in as <strong className="text-light">{userInfo.name}</strong> ({userInfo.email})
                </div>
              )}

              {loadingHistory ? (
                <p className="mb-0 text-secondary">Loading login history...</p>
              ) : loginHistory.length === 0 ? (
                <p className="mb-0 text-secondary">No login records found yet.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {loginHistory.map((item, idx) => (
                    <li
                      key={item._id || idx}
                      className="list-group-item bg-dark text-light border-secondary d-flex justify-content-between align-items-center px-0"
                    >
                      <span>Login #1 se aage ({idx + 1})</span>
                      <span className="small text-info">
                        {item.loggedInAt
                          ? new Date(item.loggedInAt).toLocaleString("en-IN")
                          : "N/A"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="modal-footer border-secondary">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
