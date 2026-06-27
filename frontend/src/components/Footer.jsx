import { useState } from "react";
import logo from "../assets/logo.png";

function Footer() {
  const [openSection, setOpenSection] = useState("info");

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? "" : section);
  };

  return (
    <footer className="shop-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="wv-logo" onClick={() => navigate("/")}>
                  <img src={logo} alt="Shop Logo" />
                </div>
          <p>Official Fashion Store</p>



          <div className="footer-social">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Zalo</a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-group">
            <h4 onClick={() => toggleSection("info")}>THÔNG TIN</h4>
            <ul className={openSection === "info" ? "show" : ""}>
              <li>Khuyến mãi</li>
              <li>Liên hệ</li>
              <li>Hệ thống cửa hàng</li>
            </ul>
          </div>

          <div className="footer-group">
            <h4 onClick={() => toggleSection("help")}>TRỢ GIÚP</h4>
            <ul className={openSection === "help" ? "show" : ""}>
              <li>Điều kiện - Điều khoản</li>
              <li>Chính sách bảo mật</li>
              <li>Chính sách đổi trả</li>
              <li>Câu hỏi thường gặp</li>
            </ul>
          </div>



          <div className="footer-group">
            <h4 onClick={() => toggleSection("shipping")}>GIAO HÀNG</h4>
            <ul className={openSection === "shipping" ? "show" : ""}>
              <li>Giao hàng tiêu chuẩn</li>
              <li>Giao hàng nhanh</li>
              <li>Kiểm tra hàng khi nhận</li>
            </ul>
          </div>
        </div>

        <div className="footer-contact">
          <h4>LIÊN HỆ</h4>
          <p>Hotline: 1900 1234</p>
          <p>Email: support@moore.com</p>
          <p>Địa chỉ: TP. Hồ Chí Minh, Việt Nam</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 MOORE. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;