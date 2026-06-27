import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const response = await api.get("/categories");
    setCategories(response.data);
  };

  const handleSubmit = async () => {
    if (editingId) {
      await api.put(`/categories/${editingId}`, {
        name,
        description,
        active: true,
      });
      alert("Cập nhật danh mục thành công");
    } else {
      await api.post("/categories", {
        name,
        description,
      });
      alert("Thêm danh mục thành công");
    }

    setName("");
    setDescription("");
    setEditingId(null);
    loadCategories();
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description);
  };

  const handleDelete = async (id) => {
    if (confirm("Bạn có chắc muốn xóa danh mục này không?")) {
      await api.delete(`/categories/${id}`);
      alert("Xóa danh mục thành công");
      loadCategories();
    }
  };

  return (
    <div>
      <h1>Quản lý danh mục</h1>

      <div className="admin-form">
        <input
          type="text"
          placeholder="Tên danh mục"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Mô tả"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {editingId ? "Cập nhật" : "Thêm danh mục"}
        </button>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Tên danh mục</th>
            <th>Mô tả</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td>{category.name}</td>
              <td>{category.description}</td>
              <td>{category.active ? "Đang hoạt động" : "Ẩn"}</td>
              <td>
                <button onClick={() => handleEdit(category)}>Sửa</button>
                <button onClick={() => handleDelete(category.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminCategories;