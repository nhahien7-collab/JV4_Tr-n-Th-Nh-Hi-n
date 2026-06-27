import { useState } from "react";
import Dashboard from "./Dashboard";
import AdminCategories from "./AdminCategories";
import AdminProducts from "./AdminProducts";
import AdminUsers from "./AdminUsers";
import AdminOrders from "./AdminOrders";
import AdminSubCategories from "./AdminSubCategories";

function AdminHome() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <h2>Admin</h2>

        <button onClick={() => setTab("dashboard")}>Thống kê</button>
        <button onClick={() => setTab("categories")}>Quản lý danh mục</button>
        <button onClick={() => setTab("subcategories")}>Quản lý danh mục con</button>
        <button onClick={() => setTab("products")}>Quản lý sản phẩm</button>
        <button onClick={() => setTab("users")}>Quản lý người dùng</button>
        <button onClick={() => setTab("orders")}>Quản lý đơn hàng</button>
      </div>

      <div className="admin-content">
        {tab === "dashboard" && <Dashboard />}
        {tab === "categories" && <AdminCategories />}
        {tab === "subcategories" && <AdminSubCategories />}
        {tab === "products" && <AdminProducts />}
        {tab === "users" && <AdminUsers />}
        {tab === "orders" && <AdminOrders />}
      </div>
    </div>
  );
}

export default AdminHome;