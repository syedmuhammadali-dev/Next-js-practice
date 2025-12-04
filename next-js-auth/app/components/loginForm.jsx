"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useRouter();

  const submitData = () => {
    localStorage.setItem("email", JSON.stringify(email));
    localStorage.setItem("pass", JSON.stringify(pass));
    navigate.push("/");
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="lg:w-2/6 md:w-1/2 bg-gray-100 rounded-lg p-8 flex flex-col w-full max-w-md shadow-lg">
        <h2 className="text-gray-900 text-2xl font-semibold text-center mb-6">
          Login
        </h2>

        <div className="relative mb-4">
          <label htmlFor="email" className="leading-7 text-sm text-gray-600">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            id="email"
            name="email"
            className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none
             text-gray-700 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
          />
        </div>

        <div className="relative mb-6">
          <label htmlFor="password" className="leading-7 text-sm text-gray-600">
            Password
          </label>
          <input
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            type="password"
            id="password"
            name="password"
            className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none
             text-gray-700 py-2 px-3 leading-8 transition-colors duration-200 ease-in-out"
          />
        </div>

        <button
          onClick={submitData}
          className="text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg transition duration-200"
        >
          Login
        </button>

        <p className="text-xs text-gray-500 mt-3 text-center">
          Literally you probably haven&apos;t heard of them jean shorts.
        </p>
      </div>
    </section>
  );
};

export default LoginForm;
