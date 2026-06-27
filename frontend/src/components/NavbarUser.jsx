import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import api from "../services/api";

function NavbarUser({ user, onLogout }) {
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      const categoryRes = await api.get("/categories");
      const subCategoryRes = await api.get("/subcategories");

      setCategories(categoryRes.data);
      setSubCategories(subCategoryRes.data);
    } catch (error) {
      console.log("Lỗi load menu:", error);
    }
  };

  const getSubCategories = (categoryId) => {
    return subCategories.filter((sub) => sub.categoryId === categoryId);
  };

  const handleCart = () => {
    if (!user) {
      alert("Bạn cần đăng nhập để xem giỏ hàng");
      navigate("/login");
      return;
    }

    navigate("/cart");
  };
const handleSearch = () => {
  if (!keyword.trim()) return;

  navigate(`/search?keyword=${encodeURIComponent(keyword)}`);
};

  return (
    <header className="wv-header">
      <div className="wv-logo" onClick={() => navigate("/")}>
        <img src={logo} alt="Shop Logo" />
      </div>

      <nav className="wv-menu">


        {categories.map((category) => (
          <div className="nav-category" key={category.id}>
            <span>{category.name}</span>

            <div className="mega-menu">
              <div className="mega-column">
                <h4>{category.name}</h4>

                {getSubCategories(category.id).length === 0 ? (
                  <p>Chưa có danh mục nhỏ</p>
                ) : (
                  getSubCategories(category.id).map((sub) => (
                    <p
                      key={sub.id}
                      onClick={() => navigate(`/subcategory/${sub.id}`)}
                    >
                      {sub.name}
                    </p>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </nav>
<div className="wv-search">
  <input
    type="text"
    placeholder="Tìm sản phẩm..."
    value={keyword}
    onChange={(e) => setKeyword(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") handleSearch();
    }}
  />

  <button onClick={handleSearch}>
    🔍
  </button>
</div>
      <div className="wv-actions">
        <span>VN</span>
        <span>|</span>

        <span onClick={handleCart}>Giỏ hàng</span>

        <span>|</span>

        {user ? (
          <div className="user-dropdown">
            <span
              className="user-name"
              onClick={() => setOpenMenu(!openMenu)}
            >
              {user.fullName || user.email} ▾
            </span>

            {openMenu && (
              <div className="dropdown-menu">
                <button onClick={() => navigate("/account")}>Tài khoản</button>

                <button onClick={() => navigate("/orders")}>
                  Lịch sử đơn hàng
                </button>

                <button onClick={onLogout}>Đăng xuất</button>
              </div>
            )}
          </div>
        ) : (
          <span onClick={() => navigate("/login")}>Log In ▾</span>
        )}

        <span>|</span>
        <span>Hỗ trợ</span>
      </div>
    </header>
  );
}

export default NavbarUser;