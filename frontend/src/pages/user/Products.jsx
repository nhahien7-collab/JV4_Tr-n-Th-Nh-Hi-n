import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import ProductDetail from "./ProductDetail";
import "../../App.css";

function Products({ user }) {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [keyword, setKeyword] = useState("");

  const userId = user?.id;
  const size = 8;

  useEffect(() => {
    loadProducts();
  }, [page]);

  const loadProducts = async () => {
    try {
      const url = keyword.trim()
        ? `/products/search-page?name=${keyword}&page=${page}&size=${size}`
        : `/products/page?page=${page}&size=${size}`;

      const response = await api.get(url);

      setProducts(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
    } catch (error) {
      console.error(error);
      alert("Không thể tải danh sách sản phẩm");
    }
  };

  const handleSearch = () => {
    setPage(0);
    setTimeout(() => {
      loadProducts();
    }, 0);
  };

  const addToCart = async (productId) => {
    if (!userId) {
      alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng");
      navigate("/login");
      return;
    }

    try {
      await api.post(`/cart/${userId}`, {
        productId,
        quantity: 1,
      });

      alert("Đã thêm vào giỏ hàng");
    } catch (error) {
      console.error(error);
      alert("Không thể thêm sản phẩm vào giỏ hàng");
    }
  };

  const viewDetail = (product) => {
    setSelectedProduct(product);
  };

  if (selectedProduct) {
    return (
      <ProductDetail
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
    );
  }

  return (
    <div className="products-section">
      <h1>Danh sách sản phẩm</h1>

      <div className="product-search-box">
        <input
          placeholder="Tìm kiếm sản phẩm..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button onClick={handleSearch}>Tìm kiếm</button>
      </div>

      {products.length === 0 ? (
        <div className="empty-cart">
          <h2>Không có sản phẩm</h2>
          <p>Vui lòng thử từ khóa khác.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => {
            const isInactive = product.active === false;
            const isOutOfStock = product.quantity <= 0;

            return (
              <div className="product-card" key={product.id}>
                <img
                  src={
                    product.imageUrl ||
                    "https://via.placeholder.com/400x400?text=No+Image"
                  }
                  alt={product.name}
                  className="product-img"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/400x400?text=No+Image";
                  }}
                />

                <div className="product-info">
                  <h3>{product.name}</h3>

                  <h2>{product.price?.toLocaleString()} VNĐ</h2>

                  <div className="product-actions">
                    {isInactive ? (
                      <button disabled>Ngừng kinh doanh</button>
                    ) : isOutOfStock ? (
                      <button disabled>Hết hàng</button>
                    ) : (
                      <button onClick={() => addToCart(product.id)}>
                        Thêm vào giỏ hàng
                      </button>
                    )}

                    <button onClick={() => viewDetail(product)}>
                      Xem chi tiết
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            ‹ Trước
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={page === index ? "active-page" : ""}
              onClick={() => setPage(index)}
            >
              {index + 1}
            </button>
          ))}

          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Sau ›
          </button>
        </div>
      )}
    </div>
  );
}

export default Products;