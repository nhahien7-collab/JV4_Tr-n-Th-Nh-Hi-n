import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    loadProducts();
    loadCategories();
    loadSubCategories();
  }, []);

  const loadProducts = async () => {
    const response = await api.get("/products");
    setProducts(response.data);
  };

  const loadCategories = async () => {
    const response = await api.get("/categories");
    setCategories(response.data);
  };

  const loadSubCategories = async () => {
    const response = await api.get("/subcategories");
    setSubCategories(response.data);
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice("");
    setQuantity("");
    setCategoryId("");
    setSubCategoryId("");
    setImageUrl("");
    setImageFile(null);
  };

  const uploadImage = async () => {
    if (!imageFile) return imageUrl;

    const formData = new FormData();
    formData.append("file", imageFile);

    const response = await api.post("/files/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  };

  const saveProduct = async () => {
    if (!name || !description || !price || !quantity || !categoryId || !subCategoryId) {
      alert("Vui lòng nhập đầy đủ thông tin sản phẩm");
      return;
    }

    const uploadedImageUrl = await uploadImage();

    const productData = {
      name,
      description,
      price: Number(price),
      quantity: Number(quantity),
      categoryId,
      subCategoryId,
      imageUrl: uploadedImageUrl,
      active: true,
    };

    if (editingId) {
      await api.put(`/products/${editingId}`, productData);
      alert("Cập nhật sản phẩm thành công");
    } else {
      await api.post("/products", productData);
      alert("Thêm sản phẩm thành công");
    }

    resetForm();
    loadProducts();
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setName(product.name || "");
    setDescription(product.description || "");
    setPrice(product.price || "");
    setQuantity(product.quantity || "");
    setCategoryId(product.categoryId || "");
    setSubCategoryId(product.subCategoryId || "");
    setImageUrl(product.imageUrl || "");
    setImageFile(null);
  };

  const deleteProduct = async (id) => {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này không?")) {
      await api.delete(`/products/${id}`);
      alert("Xóa sản phẩm thành công");
      loadProducts();
    }
  };

  const getCategoryName = (id) => {
    return categories.find((category) => category.id === id)?.name || "Không rõ";
  };

  const getSubCategoryName = (id) => {
    return subCategories.find((sub) => sub.id === id)?.name || "Không rõ";
  };

  const filteredSubCategories = subCategories.filter(
    (sub) => sub.categoryId === categoryId
  );

  return (
    <div>
      <h1>Quản lý sản phẩm</h1>

      <div className="admin-form product-admin-form">
        <input
          placeholder="Tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setSubCategoryId("");
          }}
        >
          <option value="">Chọn danh mục lớn</option>
          {categories.map((category) => (
            <option value={category.id} key={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={subCategoryId}
          onChange={(e) => setSubCategoryId(e.target.value)}
        >
          <option value="">Chọn danh mục con</option>
          {filteredSubCategories.map((sub) => (
            <option value={sub.id} key={sub.id}>
              {sub.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Giá"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Số lượng"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <textarea
          rows={5}
          placeholder="Nhập mô tả sản phẩm..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        {imageUrl && (
          <div className="preview-box">
            <img src={imageUrl} alt="preview" />
          </div>
        )}

        <button onClick={saveProduct}>
          {editingId ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
        </button>

        {editingId && <button onClick={resetForm}>Hủy sửa</button>}
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Ảnh</th>
            <th>Tên sản phẩm</th>
            <th>Mô tả</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Danh mục</th>
            <th>Danh mục con</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    width="80"
                    height="80"
                    style={{ objectFit: "cover", borderRadius: "10px" }}
                  />
                ) : (
                  "Chưa có ảnh"
                )}
              </td>

              <td>{product.name}</td>
              <td>{product.description}</td>
              <td>{product.price?.toLocaleString()} VNĐ</td>
              <td>{product.quantity}</td>
              <td>{getCategoryName(product.categoryId)}</td>
              <td>{getSubCategoryName(product.subCategoryId)}</td>

              <td>
                <button onClick={() => editProduct(product)}>Sửa</button>
                <button onClick={() => deleteProduct(product.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProducts;