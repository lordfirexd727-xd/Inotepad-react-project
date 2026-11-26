"use client";

import React from "react";
import Login from "@/components/Login"; // apna exact component path check kar lena
import Navbar from "@/components/Navbar";

export default function LoginPage() {
  return (
    <div>
    <Navbar />
    <Login />
    </div>
  );
}