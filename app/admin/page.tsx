"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function AdminPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      username === "admin" &&
      password === "tpt2026"
    ) {
      sessionStorage.setItem(
        "adminLoggedIn",
        "true"
      );

      Swal.fire({
        icon: "success",
        title: "Login Successful",
      });

      router.push("/dashboard");
    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid Credentials",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-sky-50 p-4">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-orange-500 mb-2">
          Admin Login
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Drone Workshop Dashboard
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border p-4 rounded-xl"
          />

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}