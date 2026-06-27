import { useNavigate } from "react-router-dom";

function ProductDetail({ product, onBack, onAddToCart }) {
  const navigate = useNavigate();

  if (!product) return null;

  return (
    <div className="detail-page-weverse">
      <button className="detail-back" onClick={onBack}>
        ← Quay lại
      </button>

      <div className="detail-layout">
        <div className="detail-left">
          <img
            src={
              product.imageUrl ||
              "https://via.placeholder.com/500x650?text=No+Image"
            }
            alt={product.name}
            className="detail-main-img"
          />
        </div>

        <div className="detail-right">
          <p className="detail-brand">MOORE</p>
          <h1>{product.name}</h1>

          <div className="detail-tag">EXCLUSIVE</div>

          <h2>{product.price?.toLocaleString()} VNĐ</h2>
          <p className="tax-text">Tax not included</p>

          <div className="detail-option">
            <h3>Size</h3>
            <select>
              <option>Please select an option.</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>
          </div>

          <div className="detail-option">
            <h3>Số lượng còn</h3>
            <p>{product.quantity}</p>
          </div>

          <button
            className="purchase-btn"
            onClick={() => onAddToCart(product.id)}
          >
            Purchase
          </button>
        </div>
      </div>

      <div className="detail-tabs">
        <button>Details</button>
        <button>Notes</button>
      </div>

      <div className="detail-info-box">
        <h2>Information</h2>

        <div className="info-row">
          <span>Product Name</span>
          <p>{product.name}</p>
        </div>

        <div className="info-row">
          <span>Description</span>
          <p>{product.description}</p>
        </div>

        <div className="info-row">
          <span>Material</span>
          <p>Cotton / Polyester</p>
        </div>

        <div className="info-row">
          <span>Country of manufacture</span>
          <p>Viet Nam</p>
        </div>

        <div className="info-row">
          <span>Precautions</span>
          <p>
            Vui lòng kiểm tra kỹ sản phẩm trước khi nhận hàng. Không đổi trả
            với sản phẩm đã qua sử dụng hoặc bị hư hỏng do người dùng.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;