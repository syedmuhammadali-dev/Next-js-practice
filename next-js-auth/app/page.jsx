"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("email");
    const pass = localStorage.getItem("password");

    if (!email && !pass) {
      router.push("/login");
    }
  }, [router]);

  const logoutHandle = () => {
    localStorage.clear();
    router.push("/login");
  };

  if (typeof window === "undefined") return null;

  return (
    <>
      <h1>Home</h1>
      <button onClick={logoutHandle}>Logout</button>
    </>
  );
};

export default Home;
