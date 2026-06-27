import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (!email.includes("@")) {
      alert("Email không hợp lệ");
      return;
    }

    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    if (password !== confirmPassword) {
      alert("Mật khẩu xác nhận không khớp");
      return;
    }

    try {
      const response = await api.post("/users/register", {
        fullName,
        email,
        password,
      });

      if (response.data === "Email đã tồn tại") {
        alert("Email đã tồn tại");
        return;
      }

      alert("Đăng ký thành công. Email chào mừng đã được gửi!");
      navigate("/login");
    } catch (error) {
      alert("Đăng ký thất bại");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Tạo tài khoản</h1>
        <p className="auth-subtitle">
          Đăng ký để mua sắm và theo dõi đơn hàng tại MOORE
        </p>

        <input
          type="text"
          placeholder="Họ và tên"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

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

        <input
          type="password"
          placeholder="Nhập lại mật khẩu"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button onClick={handleRegister}>Đăng ký</button>

        <button className="link-btn" onClick={() => navigate("/login")}>
          Đã có tài khoản? Đăng nhập
        </button>
      </div>
    </div>
  );
}

export default Register;