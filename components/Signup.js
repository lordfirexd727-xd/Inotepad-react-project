"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAlert } from "@/context/alert/AlertContext";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://inotepad-react-project-1.onrender.com";

const Signup = () => {
  const router = useRouter();
  const { showAlert } = useAlert();

  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    setCredentials((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (credentials.password !== credentials.cpassword) {
      showAlert("Passwords do not match", "danger");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: credentials.name.trim(),
          email: credentials.email.trim(),
          password: credentials.password,
        }),
      });

      const rawText = await response.text();
      let json = {};

      try {
        json = JSON.parse(rawText);
      } catch {
        console.error("Non-JSON response from signup:", rawText);
        showAlert("Unexpected response from server", "danger");
        return;
      }

      if (!response.ok || !json.success) {
        const errorMsg =
          json.error ||
          json.errors?.[0]?.msg ||
          "Could not create account";
        showAlert(errorMsg, "danger");
        return;
      }

      const token = json.authtoken || json.token;
      if (token) {
        localStorage.setItem("token", token);
      }

      setCredentials({
        name: "",
        email: "",
        password: "",
        cpassword: "",
      });

      showAlert("Account created successfully", "success");
      setTimeout(() => {
        router.push("/");
      }, 150);
    } catch (error) {
      console.error("Signup request failed:", error);
      showAlert("Network error while creating account", "danger");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container my-4" style={{ maxWidth: "480px" }}>
      <h2 className="mb-3">Create an Account</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={credentials.name}
            onChange={onChange}
            minLength={3}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={credentials.email}
            onChange={onChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={credentials.password}
            onChange={onChange}
            minLength={6}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="cpassword" className="form-label">
            Confirm Password
          </label>
          <input
            type="password"
            className="form-control"
            id="cpassword"
            name="cpassword"
            value={credentials.cpassword}
            onChange={onChange}
            minLength={6}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={submitting}
        >
          {submitting ? "Creating Account..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Signup;
