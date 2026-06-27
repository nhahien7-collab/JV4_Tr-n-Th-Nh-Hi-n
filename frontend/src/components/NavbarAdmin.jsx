import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function NavbarAdmin({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <header className="admin-navbar">

      <div
        className="admin-logo"
        onClick={() => navigate("/")}
      >
        <div className="wv-logo" onClick={() => navigate("/")}>
                <img src={logo} alt="Shop Logo" />
              </div>

        <div>
          <h2>MOOORE</h2>
          <span>Admin Dashboard</span>
        </div>
      </div>

      <div className="admin-navbar-right">

        <div className="admin-info">

          <div className="admin-avatar">
            {(user.fullName || user.email)
              .charAt(0)
              .toUpperCase()}
          </div>

          <div>

            <strong>
              {user.fullName}
            </strong>

            <p>Administrator</p>

          </div>

        </div>

        <button
          className="logout-btn"
          onClick={onLogout}
        >
          Đăng xuất
        </button>

      </div>

    </header>
  );
}

export default NavbarAdmin;