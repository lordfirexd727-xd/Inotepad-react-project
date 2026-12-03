"use client";

import React from "react";
import Login from "@/components/Login";
import Navbar from "@/components/Navbar";
import Alerts from "@/components/Alert";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <Alerts />
      <Login />
    </>
  );
}