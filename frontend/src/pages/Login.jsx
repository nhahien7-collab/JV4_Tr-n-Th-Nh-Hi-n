import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await api.post("/users/login", {
        email,
        password,
      });

      if (!response.data || !response.data.id) {
        alert("Sai email hoặc mật khẩu");
        return;
      }

      localStorage.setItem("user", JSON.stringify(response.data));
      onLoginSuccess(response.data);

      if (response.data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Đăng nhập</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Đăng nhập</button>

        <button className="link-btn" onClick={() => navigate("/forgot-password")}>
          Quên mật khẩu?
        </button>

        <button className="link-btn" onClick={() => navigate("/register")}>
          Chưa có tài khoản? Đăng ký
        </button>
      </div>
    </div>
  );
}

export default Login;