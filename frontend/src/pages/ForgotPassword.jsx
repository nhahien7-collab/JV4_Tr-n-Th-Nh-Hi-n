import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const sendOtp = async () => {
    if (!email.trim()) {
      alert("Vui lòng nhập email");
      return;
    }

    try {
      const res = await api.post("/users/forgot-password", null, {
        params: { email },
      });

      alert(res.data);
      setStep(2);
    } catch (error) {
      console.error(error);
      alert("Không thể gửi mã OTP");
    }
  };

  const resetPassword = async () => {
    if (!otp || !password || !confirmPassword) {
      alert("Vui lòng nhập đầy đủ thông tin");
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
      const res = await api.post("/users/reset-password", null, {
        params: {
          email,
          otp,
          password,
        },
      });

      alert(res.data);

      if (res.data.includes("thành công")) {
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
      alert("Đổi mật khẩu thất bại");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Quên mật khẩu</h1>

        {step === 1 ? (
          <>
            <p className="auth-subtitle">
              Nhập email tài khoản để nhận mã OTP đặt lại mật khẩu.
            </p>

            <input
              type="email"
              placeholder="Nhập email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={sendOtp}>Gửi mã OTP</button>

            <button className="link-btn" onClick={() => navigate("/login")}>
              Quay lại đăng nhập
            </button>
          </>
        ) : (
          <>
            <p className="auth-subtitle">
              Nhập mã OTP đã gửi về email và đặt mật khẩu mới.
            </p>

            <input
              type="text"
              placeholder="Nhập mã OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <input
              type="password"
              placeholder="Mật khẩu mới"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Nhập lại mật khẩu mới"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button onClick={resetPassword}>Đổi mật khẩu</button>

            <button className="link-btn" onClick={() => setStep(1)}>
              Gửi lại OTP
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;