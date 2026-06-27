import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Checkout({ userId }) {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    if (userId) {
      loadCart();
    }
  }, [userId]);

  const loadCart = async () => {
    const res = await api.get(`/cart/${userId}`);
    setCart(res.data);
  };

  const total = cart?.items?.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  const validateForm = () => {
    if (!fullName || !email || !phone || !address || !city || !paymentMethod) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng và thanh toán");
      return false;
    }

    if (!email.includes("@")) {
      alert("Email không hợp lệ");
      return false;
    }

    if (phone.length < 9) {
      alert("Số điện thoại không hợp lệ");
      return false;
    }

    if ((paymentMethod === "MOMO" || paymentMethod === "BANK") && !paid) {
      alert("Vui lòng xác nhận đã thanh toán trước khi hoàn tất đơn hàng");
      return false;
    }

    return true;
  };

  const createOrder = async () => {
    if (!validateForm()) return;

    await api.post(`/orders/${userId}`, {
      fullName,
      email,
      phone,
      address,
      city,
      paymentMethod,
      total,
    });

    alert(`Đặt hàng thành công! Email xác nhận đã được gửi đến ${email}`);

    navigate("/orders");
  };

  if (!cart) return <h2>Đang tải...</h2>;

  return (
    <div className="checkout-page">
      <div className="checkout-form">
        <h2>THÔNG TIN GIAO HÀNG</h2>

        <input
          placeholder="Nhập họ và tên"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          placeholder="Email tài khoản"
          value={email}
          disabled
        />

        <input
          placeholder="Nhập số điện thoại"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          placeholder="Nhập địa chỉ"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">Chọn tỉnh / thành</option>
          <option value="Hồ Chí Minh">Hồ Chí Minh</option>
          <option value="Cần Thơ">Cần Thơ</option>
          <option value="Hà Nội">Hà Nội</option>
        </select>

        <select
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setPaid(false);
          }}
        >
          <option value="">Phương thức thanh toán</option>
          <option value="COD">Thanh toán khi nhận hàng COD</option>
          <option value="MOMO">Ví MoMo</option>
          <option value="BANK">Quét mã ngân hàng</option>
        </select>

        {paymentMethod === "MOMO" && (
          <div className="payment-box">
            <h3>Thanh toán qua MoMo</h3>
            <div className="qr-box">QR MOMO</div>
            <p>Số tiền: {total?.toLocaleString()} VNĐ</p>

            <label>
              <input
                type="checkbox"
                checked={paid}
                onChange={(e) => setPaid(e.target.checked)}
              />
              Tôi đã thanh toán qua MoMo
            </label>
          </div>
        )}

        {paymentMethod === "BANK" && (
          <div className="payment-box">
            <h3>Thanh toán ngân hàng</h3>
            <div className="qr-box">QR BANK</div>
            <p>Ngân hàng: MB Bank</p>
            <p>Số tài khoản: 123456789</p>
            <p>Chủ tài khoản: MOORE</p>
            <p>Số tiền: {total?.toLocaleString()} VNĐ</p>

            <label>
              <input
                type="checkbox"
                checked={paid}
                onChange={(e) => setPaid(e.target.checked)}
              />
              Tôi đã chuyển khoản
            </label>
          </div>
        )}
      </div>

      <div className="checkout-summary">
        <h2>TÓM TẮT ĐƠN HÀNG</h2>

        {cart.items.map((item, index) => (
          <div key={index} className="summary-item">
            <p>{item.productName}</p>
            <p>Số lượng: {item.quantity}</p>
            <strong>
              {(item.price * item.quantity)?.toLocaleString()} VNĐ
            </strong>
          </div>
        ))}

        <hr />

        <h3>Tổng tiền</h3>
        <h2>{total?.toLocaleString()} VNĐ</h2>

        <button onClick={createOrder}>HOÀN TẤT ĐƠN HÀNG</button>
        <button onClick={() => navigate("/cart")}>QUAY LẠI GIỎ HÀNG</button>
      </div>
    </div>
  );
}

export default Checkout;