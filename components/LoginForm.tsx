"use client";

import { useState } from "react";

type LoginFormProps = {
  onLogin: (token: string) => void;
};

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    let isValid = true;

    setUsernameError("");
    setPasswordError("");
    setLoginMessage("");

    if (username.trim() === "") {
      setUsernameError("Username is required.");
      isValid = false;
    } else if (!username.includes("@")) {
      setUsernameError("Username must be a valid email address.");
      isValid = false;
    }

    if (password.trim() === "") {
      setPasswordError("Password is required.");
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:3333/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.uuid) {
        onLogin(data.uuid);
      } else {
        setLoginMessage(data.message || "Login failed.");
      }
    } catch (error) {
      setLoginMessage("Could not connect to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-wrapper">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Secure Web Login</h1>
        <p className="subtitle">Enter your username and password to continue.</p>

        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="email"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="example@email.com"
        />
        {usernameError && <p className="error">{usernameError}</p>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
        />
        {passwordError && <p className="error">{passwordError}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {loginMessage && <p className="message">{loginMessage}</p>}
      </form>
    </section>
  );
}