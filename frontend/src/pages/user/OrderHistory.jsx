import { useEffect, useState } from "react";
import api from "../../services/api";

function OrderHistory({ userId }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (userId) loadOrders();
  }, [userId]);

  const loadOrders = async () => {
    const res = await api.get(`/orders/user/${userId}`);
    setOrders(res.data);
  };

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      <div className="order-filter">
        <button>All ▾</button>
        <button>Purchase confirmed</button>
      </div>

      {orders.length === 0 ? (
        <p className="empty-order">Bạn chưa có đơn hàng nào.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-top">
              <div>
                <h3>{new Date().toLocaleDateString("vi-VN")} 10:58</h3>
                <p>Order number {order.id}</p>
              </div>
              <span>›</span>
            </div>

            <div className="order-body">
              <h3>Purchase confirmed</h3>

              <div className="order-product">
                <div className="order-img"></div>

                <div>
                  <p>MOORE PRODUCT</p>
                  <strong>Số sản phẩm: {order.items?.length || 0}</strong>
                  <p>Trạng thái: {order.status || "PENDING"}</p>
                </div>
              </div>
            </div>
          </div>
        ))
      )}

      <p className="order-note">ⓘ Order history can be reviewed for up to 1 year.</p>
    </div>
  );
}

export default OrderHistory;