import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      console.log("STATUS:", res.status);

      const text = await res.text();
      console.log("RESPUESTA RAW:", text);

      if (!res.ok) {
        throw new Error("Error en login");
      }

      const data = JSON.parse(text);
      console.log("DATA:", data);

      localStorage.setItem("token", data.token);

      navigate("/dashboard");

    } catch (error) {
      console.error("ERROR:", error);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#0f0f10",
      fontFamily: "'Georgia', serif"
    }}>
      <div style={{
        background: "#1a1013",
        border: "0.5px solid #4a1b2e",
        borderRadius: "16px",
        padding: "2.5rem 2rem",
        width: "100%",
        maxWidth: "360px",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem"
      }}>
        <h2 style={{
          margin: 0,
          fontSize: "22px",
          fontWeight: "500",
          color: "#f9d0e0",
          letterSpacing: "0.02em"
        }}>Login</h2>

        <input
          placeholder="usuario"
          onChange={e => setUsername(e.target.value)}
          style={{
            background: "#110a0e",
            border: "0.5px solid #6b2040",
            borderRadius: "8px",
            padding: "10px 14px",
            color: "#f9d0e0",
            fontSize: "14px",
            outline: "none",
            width: "100%",
            boxSizing: "border-box"
          }}
        />

        <input
          type="password"
          placeholder="password"
          onChange={e => setPassword(e.target.value)}
          style={{
            background: "#110a0e",
            border: "0.5px solid #6b2040",
            borderRadius: "8px",
            padding: "10px 14px",
            color: "#f9d0e0",
            fontSize: "14px",
            outline: "none",
            width: "100%",
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            background: "#d4537e",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "11px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            letterSpacing: "0.03em",
            marginTop: "0.25rem"
          }}
        >
          Entrar
        </button>
      </div>
    </div>
  );
}

export default Login;