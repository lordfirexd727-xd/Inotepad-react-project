"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Alerts from "@/components/Alert";
import Signup from "@/components/Signup";

export default function SignupPage() {
  return (
    <>
      <Navbar />
      <Alerts />
      <Signup />
    </>
  );
}