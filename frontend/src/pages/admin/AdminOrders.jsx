import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    alert("Xác nhận đơn hàng thành công");
    loadOrders();
  };

  const getStatusLabel = (status) => {
    if (status === "PENDING") return "🟡 Chờ xác nhận";
    if (status === "CONFIRMED") return "🟢 Đã xác nhận";
    return status;
  };

  const getStatusClass = (status) => {
    if (status === "PENDING") return "status-badge pending";
    if (status === "CONFIRMED") return "status-badge confirmed";
    return "status-badge";
  };

  const renderActionButton = (order) => {
    if (order.status === "PENDING") {
      return (
        <>
          <button
            className="confirm-order-btn"
            onClick={() => updateStatus(order.id, "CONFIRMED")}
          >
            ✔ Xác nhận đơn
          </button>

          <button
            className="cancel-order-btn"
            onClick={() => updateStatus(order.id, "CANCELLED")}
          >
            ✖ Hủy đơn
          </button>
        </>
      );
    }

    if (order.status === "CONFIRMED") {
      return <span className="confirmed-text">✅ Đơn hàng đã được xác nhận</span>;
    }

    if (order.status === "CANCELLED") {
      return <span className="cancelled-text">❌ Đơn hàng đã bị hủy</span>;
    }

    return null;
  };

  return (
    <div className="admin-orders-page">
      <div className="admin-page-title">
        <div>
          <h1>Quản lý đơn hàng</h1>
          <p>Admin xác nhận các đơn hàng mới</p>
        </div>

        <div className="order-stat-card">
          <span>Tổng đơn</span>
          <strong>{orders.length}</strong>
        </div>
      </div>

      <div className="order-grid">
        {orders.map((order) => (
          <div className="admin-order-card" key={order.id}>
            <div className="admin-order-top">
              <div>
                <h3>#{order.id}</h3>
                <p>User ID: {order.userId}</p>
              </div>

              <span className={getStatusClass(order.status)}>
                {getStatusLabel(order.status)}
              </span>
            </div>

            <div className="order-progress">
              <div className="active">Đã đặt hàng</div>

              <div className={order.status === "CONFIRMED" ? "active" : ""}>
                Đã xác nhận
              </div>
            </div>

            <div className="admin-order-info">
              <p>
                <b>Số sản phẩm:</b> {order.items?.length || 0}
              </p>
            </div>

            <div className="order-action-area">
              {renderActionButton(order)}
            </div>

            <button
              className="view-order-btn"
              onClick={() => setSelectedOrder(order)}
            >
              Xem chi tiết
            </button>
          </div>
        ))}
      </div>

      {selectedOrder && (
        <div className="order-modal-overlay">
          <div className="order-modal">
            <button
              className="order-modal-close"
              onClick={() => setSelectedOrder(null)}
            >
              ×
            </button>

            <h2>Chi tiết đơn hàng</h2>

            <p>
              <b>Mã đơn:</b> {selectedOrder.id}
            </p>

            <p>
              <b>User ID:</b> {selectedOrder.userId}
            </p>

            <p>
              <b>Trạng thái:</b> {getStatusLabel(selectedOrder.status)}
            </p>

            <h3>Sản phẩm</h3>

            {selectedOrder.items?.map((item, index) => (
              <div className="modal-order-item" key={index}>
                <p>
                  <b>Product ID:</b> {item.productId}
                </p>

                <p>
                  <b>Số lượng:</b> {item.quantity}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;