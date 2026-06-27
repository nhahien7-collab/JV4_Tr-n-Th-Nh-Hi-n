import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import NavbarUser from "./components/NavbarUser";
import NavbarAdmin from "./components/NavbarAdmin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserHome from "./pages/user/UserHome";
import AdminHome from "./pages/admin/AdminHome";
import Cart from "./pages/user/Cart";
import Checkout from "./pages/user/Checkout";
import OrderHistory from "./pages/user/OrderHistory";
import Account from "./pages/user/Account";
import Footer from "./components/Footer";
import SubCategoryProducts from "./pages/user/SubCategoryProducts";
import CategoryProducts from "./pages/user/CategoryProducts";
import Chatbot from "./components/Chatbot";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  if (user?.role === "ADMIN") {
    return (
      <div className="app">
        <NavbarAdmin user={user} onLogout={handleLogout} />
        <AdminHome />
          <Footer />
      </div>
    );
  }

return (
  <div className="app">
    <NavbarUser user={user} onLogout={handleLogout} />

    <Routes>
      <Route path="/" element={<UserHome user={user} />} />

      <Route
        path="/cart"
        element={
          user ? (
            <Cart userId={user.id} />
          ) : (
            <Login onLoginSuccess={(userData) => setUser(userData)} />
          )
        }
      />

      <Route
        path="/checkout"
        element={
          user ? (
            <Checkout userId={user.id} />
          ) : (
            <Login onLoginSuccess={(userData) => setUser(userData)} />
          )
        }
      />

      <Route
        path="/orders"
        element={
          user ? (
            <OrderHistory userId={user.id} />
          ) : (
            <Login onLoginSuccess={(userData) => setUser(userData)} />
          )
        }
      />

      <Route
        path="/login"
        element={<Login onLoginSuccess={(userData) => setUser(userData)} />}
      />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/account"
        element={
          user ? (
            <Account user={user} />
          ) : (
            <Login onLoginSuccess={(userData) => setUser(userData)} />
          )
        }
      />
      <Route
        path="/subcategory/:id"
        element={<SubCategoryProducts user={user} />}
      />
      <Route
        path="/category/:id"
        element={<CategoryProducts user={user} />}
      />
    </Routes>
    <Footer />
     <Chatbot />
  </div>
);
}

export default App;