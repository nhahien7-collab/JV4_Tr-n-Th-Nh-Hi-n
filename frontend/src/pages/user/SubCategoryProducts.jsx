import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import Products from "./Products";

function SubCategoryProducts({ user }) {
  const { id } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, [id]);

  const loadProducts = async () => {
    const response = await api.get(`/products/subcategory/${id}`);
    setProducts(response.data);
  };

  return (
    <div className="products-section">
      <h1>Sản phẩm theo danh mục</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={
                product.imageUrl ||
                "https://via.placeholder.com/400x500?text=No+Image"
              }
              alt={product.name}
              className="product-img"
            />

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <h2>{product.price?.toLocaleString()} VNĐ</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubCategoryProducts;