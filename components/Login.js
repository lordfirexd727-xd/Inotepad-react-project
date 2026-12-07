"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAlert } from "@/context/alert/AlertContext";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://inotepad-react-project-1.onrender.com";

const Login = () => {
  const router = useRouter();
  const { showAlert } = useAlert();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: credentials.email.trim(),
          password: credentials.password,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        const message =
          json.error ||
          (Array.isArray(json.errors) && json.errors[0]?.msg) ||
          "Incorrect email or password";
        showAlert(message, "danger");
        return;
      }

      const token = json.authtoken || json.token;
      if (token) {
        localStorage.setItem("token", token);
        showAlert("Login successful", "success");
        router.push("/");
      } else {
        showAlert("Token not received from server", "danger");
      }
    } catch (err) {
      console.error("Login error:", err);
      showAlert("Server error. Please try again later.", "danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: "450px" }}>
      <h2 className="mb-4">Login</h2>

      <form onSubmit={handlesubmit}>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            name="email"
            value={credentials.email}
            onChange={onChange}
            aria-describedby="emailHelp"
            required
          />
          <div id="emailHelp" className="form-text">
            We&apos;ll never share your email with anyone else.
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            name="password"
            value={credentials.password}
            onChange={onChange}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary btn-solid theme-primary w-100"
        >
          {loading ? "Logging in..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Login;
