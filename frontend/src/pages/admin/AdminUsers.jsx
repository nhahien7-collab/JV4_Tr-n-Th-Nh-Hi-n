import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import api from "../../services/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const response = await api.get("/users");
    setUsers(response.data);
  };

  const onlyCustomers = users.filter((user) => user.role === "USER");

  const today = new Date().toLocaleDateString("vi-VN");

  const todayUsers = onlyCustomers.filter((user) => {
    if (!user.createdAt) return false;
    return new Date(user.createdAt).toLocaleDateString("vi-VN") === today;
  });

  const activeUsers = onlyCustomers.filter((user) => user.active);

  const getLast7DaysData = () => {
    const result = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const label = date.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
      });

      const count = onlyCustomers.filter((user) => {
        if (!user.createdAt) return false;

        const userDate = new Date(user.createdAt).toLocaleDateString("vi-VN", {
          day: "2-digit",
          month: "2-digit",
        });

        return userDate === label;
      }).length;

      result.push({
        day: label,
        count,
      });
    }

    return result;
  };

  const filteredUsers = onlyCustomers.filter((user) => {
    const text = `${user.fullName} ${user.email}`.toLowerCase();
    return text.includes(keyword.toLowerCase());
  });

  return (
    <div className="admin-users-page">
      <div className="admin-page-title">
        <div>
          <h1>Quản lý người dùng</h1>
          <p>Theo dõi khách hàng đăng ký tài khoản trên SHOPVN</p>
        </div>
      </div>

      <div className="user-summary">
        <div className="summary-card">
          <span>👥</span>
          <h2>{onlyCustomers.length}</h2>
          <p>Tổng khách hàng</p>
        </div>

        <div className="summary-card">
          <span>📅</span>
          <h2>{todayUsers.length}</h2>
          <p>Đăng ký hôm nay</p>
        </div>

        <div className="summary-card">
          <span>🟢</span>
          <h2>{activeUsers.length}</h2>
          <p>Đang hoạt động</p>
        </div>
      </div>

      <div className="user-chart-box">
        <h2>Thống kê đăng ký 7 ngày gần nhất</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={getLast7DaysData()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#838f58"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <input
        className="user-search"
        placeholder="Tìm kiếm theo tên hoặc email..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <table className="admin-table">
        <thead>
          <tr>
            <th>Khách hàng</th>
            <th>Email</th>
            <th>Ngày đăng ký</th>
            <th>Trạng thái</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>
                <div className="user-cell">
                  <div className="user-avatar">
                    {(user.fullName || user.email).charAt(0).toUpperCase()}
                  </div>

                  <strong>{user.fullName}</strong>
                </div>
              </td>

              <td>{user.email}</td>

              <td>
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("vi-VN")
                  : "Chưa có dữ liệu"}
              </td>

              <td>
                <span className={user.active ? "user-active" : "user-locked"}>
                  {user.active ? "Đang hoạt động" : "Đã khóa"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUsers;