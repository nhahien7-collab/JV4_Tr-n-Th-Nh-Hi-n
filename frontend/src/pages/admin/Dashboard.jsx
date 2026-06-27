import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../../services/api";

function Dashboard() {
  const [data, setData] = useState({});
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadDashboard();
    loadOrders();
  }, []);

  const loadDashboard = async () => {
    const res = await api.get("/dashboard");
    setData(res.data);
  };

  const loadOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  const statusData = [
    {
      name: "Chờ xác nhận",
      value: orders.filter((o) => o.status === "PENDING").length,
    },
    {
      name: "Đã xác nhận",
      value: orders.filter((o) => o.status === "CONFIRMED").length,
    },
    {
      name: "Đã hủy",
      value: orders.filter((o) => o.status === "CANCELLED").length,
    },
  ];

  const overviewData = [
    {
      name: "Người dùng",
      value: data.totalUsers || 0,
    },
    {
      name: "Sản phẩm",
      value: data.totalProducts || 0,
    },
    {
      name: "Đơn hàng",
      value: data.totalOrders || 0,
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-title">
        <div>
          <h1>Dashboard Admin</h1>
          <p>Tổng quan hoạt động của hệ thống SHOPVN</p>
        </div>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <div className="dashboard-icon">👤</div>
          <div>
            <p>Tổng người dùng</p>
            <h2>{data.totalUsers || 0}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-icon">🛍️</div>
          <div>
            <p>Tổng sản phẩm</p>
            <h2>{data.totalProducts || 0}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-icon">📦</div>
          <div>
            <p>Tổng đơn hàng</p>
            <h2>{data.totalOrders || 0}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-chart-grid">
        <div className="dashboard-chart-card">
          <h2>Thống kê tổng quan</h2>
          <p>So sánh số lượng người dùng, sản phẩm và đơn hàng</p>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={overviewData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-chart-card">
          <h2>Trạng thái đơn hàng</h2>
          <p>Tỷ lệ đơn hàng theo trạng thái xử lý</p>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell key={index} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;