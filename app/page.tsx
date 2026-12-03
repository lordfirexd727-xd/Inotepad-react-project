"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HomeContent from "../components/Home";
import Notestate from "@/context/notes/Notestate";
import Alerts from "@/components/Alert";

export default function HomePage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem("token") || localStorage.getItem("authtoken");

    if (!token) {
      router.replace("/login");
      return;
    }

    setAuthorized(true);
  }, [router]);

  if (!authorized) {
    return null;
  }

  return (
    <Notestate>
      <Navbar />
      <Alerts />
      <HomeContent />
    </Notestate>
  );
}