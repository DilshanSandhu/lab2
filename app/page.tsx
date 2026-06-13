"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm";
import ChuckNorris from "../components/ChuckNorris";

export default function Page() {
  const [token, setToken] = useState<string | null>(null);

  const handleLogin = (newToken: string) => {
    setToken(newToken);
  };

  const handleLogout = async () => {
    if (token) {
      try {
        await fetch("http://localhost:3333/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } catch (error) {
        console.log("Logout error:", error);
      }
    }

    setToken(null);
  };

  return (
    <main>
      {token ? (
        <ChuckNorris token={token} onLogout={handleLogout} />
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </main>
  );
}