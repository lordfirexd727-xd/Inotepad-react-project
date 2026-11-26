"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HomeContent from "../components/Home";
import Notestate from "@/context/notes/Notestate";
import Alert from "@/components/Alert";

export default function HomePage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    const token =
      localStorage.getItem("token") || localStorage.getItem("authtoken");

    if (!token) {
      router.replace("/login");
      return;
    }

    setAuthorized(true);
    setAlertMessage("Login successful!");

    const timer = setTimeout(() => {
      setAlertMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  if (!authorized) {
    return null;
  }

  return (
    <Notestate>
      <Navbar />
      {alertMessage && <Alert message={alertMessage} type="success" />}
      <HomeContent />
    </Notestate>
  );
}