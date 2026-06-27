import { useEffect, useState } from "react";
import api from "../../services/api";
import ProductDetail from "./ProductDetail";
import { useNavigate } from "react-router-dom";

function CategorySections({ user }) {
  const [categories, setCategories] = useState([]);
  const [productsByCategory, setProductsByCategory] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
const navigate = useNavigate();
  const userId = user?.id;

  useEffect(() => {
    loadCategoriesAndProducts();
  }, []);

  const loadCategoriesAndProducts = async () => {
    const categoryRes = await api.get("/categories");
    const categoryList = categoryRes.data;
    setCategories(categoryList);

    const data = {};

    for (const category of categoryList) {
      const productRes = await api.get(`/products/category/${category.id}`);
      data[category.id] = productRes.data;
    }

    setProductsByCategory(data);
  };

  const addToCart = async (productId) => {
    if (!userId) {
      alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng");
      window.location.href = "/login";
      return;
    }

    await api.post(`/cart/${userId}`, {
      productId,
      quantity: 1,
    });

    alert("Đã thêm vào giỏ hàng");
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
    <div className="category-sections">
      {categories.map((category) => {
        const products = productsByCategory[category.id] || [];

        if (products.length === 0) return null;

        return (
          <section className="category-block" key={category.id}>
            <div className="category-header">
                <span className="now-badge">Now</span>

                <h2
                    className="category-title"
                    onClick={() => navigate(`/category/${category.id}`)}
                >
                    {category.name} <span>›</span>
                </h2>
            </div>

            <div className="category-product-row">
              {products.slice(0, 4).map((product) => (
                <div className="category-product-card" key={product.id}>
                  <img
                    src={
                      product.imageUrl ||
                      "https://via.placeholder.com/300x300?text=No+Image"
                    }
                    alt={product.name}
                  />

                  <div className="category-product-info">
                    <p>{product.name}</p>
                    <strong>{product.price?.toLocaleString()} VNĐ</strong>

                    <div className="category-product-actions">
                      <button onClick={() => addToCart(product.id)}>
                        Thêm giỏ hàng
                      </button>

                      <button onClick={() => setSelectedProduct(product)}>
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default CategorySections;