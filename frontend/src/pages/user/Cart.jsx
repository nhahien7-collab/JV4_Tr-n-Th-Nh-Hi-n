import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function Cart({ userId }) {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) loadCart();
  }, [userId]);

  const loadCart = async () => {
    const response = await api.get(`/cart/${userId}`);
    setCart(response.data);
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    await api.put(`/cart/${userId}/${productId}?quantity=${quantity}`);
    loadCart();
  };

  const removeItem = async (productId) => {
    await api.delete(`/cart/${userId}/${productId}`);
    loadCart();
  };

  const clearCart = async () => {
    if (confirm("Bạn có chắc muốn xóa tất cả sản phẩm trong giỏ hàng không?")) {
      await api.delete(`/cart/${userId}`);
      loadCart();
    }
  };

  if (!userId) return null;
  if (!cart) return <h2>Đang tải...</h2>;

  const total = cart.items.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>Giỏ hàng</h1>

      <div className="cart-tabs">
        <div className="active">Sản phẩm ({cart.items.length})</div>
      </div>

      <div className="cart-address">
        📍 66 Đường Tân Thới Nhất 25, Quận 12, TP. Hồ Chí Minh
        <button>Thay đổi</button>
      </div>

      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <h2>Giỏ hàng đang trống</h2>
          <p>Hãy tiếp tục mua sắm để chọn sản phẩm yêu thích nhé.</p>
          <button onClick={() => navigate("/")}>Tiếp tục mua sắm</button>
        </div>
      ) : (
        <div className="cart-box">
          <div className="cart-box-header">
            <label>
              <input type="checkbox" checked readOnly /> Chọn tất cả
            </label>

            <button className="delete-btn" onClick={clearCart}>
              Xóa tất cả
            </button>
          </div>

          {cart.items.map((item) => (
            <div className="cart-row" key={item.productId}>
              <input type="checkbox" checked readOnly />

              <img
                src={
                  item.imageUrl ||
                  item.productImage ||
                  item.image ||
                  "https://via.placeholder.com/120x120?text=No+Image"
                }
                alt={item.productName || "Sản phẩm"}
                className="cart-img"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/120x120?text=No+Image";
                }}
              />

              <div className="cart-info">
                <h3>{item.productName}</h3>
                <span className="cart-badge">Chính hãng</span>
                <p>Phân loại: Mặc định</p>
                <p>Dự kiến giao hàng: 27/10/2026 - 03/11/2026</p>
              </div>

              <div className="cart-qty">
                <button
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity - 1)
                  }
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity + 1)
                  }
                >
                  +
                </button>

                <button
                  className="mini-delete"
                  onClick={() => removeItem(item.productId)}
                >
                  Xóa
                </button>
              </div>

              <div className="cart-price">
                <strong>
                  {(item.price * item.quantity)?.toLocaleString()} VNĐ
                </strong>

                <button onClick={() => removeItem(item.productId)}>×</button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <div>
              <p>
                Tạm tính ({cart.items.length} sản phẩm)
                <strong>{total.toLocaleString()} VNĐ</strong>
              </p>

              <p>
                Phí vận chuyển
                <strong>Miễn phí</strong>
              </p>
            </div>

            <div>
              <h3>Tổng thanh toán</h3>
              <h2>{total.toLocaleString()} VNĐ</h2>
              <small>Đã bao gồm VAT</small>
            </div>
          </div>
        </div>
      )}

      {cart.items.length > 0 && (
        <div className="cart-bottom">
          <button onClick={() => navigate("/")}>← Tiếp tục mua sắm</button>

          <button onClick={() => navigate("/checkout")}>
            Thanh toán ({cart.items.length})
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;