import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminSubCategories() {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    loadCategories();
    loadSubCategories();
  }, []);

  const loadCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const loadSubCategories = async () => {
    const res = await api.get("/subcategories");
    setSubCategories(res.data);
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setCategoryId("");
  };

  const saveSubCategory = async () => {
    if (!name || !categoryId) {
      alert("Vui lòng nhập tên danh mục con và chọn danh mục cha");
      return;
    }

    const data = {
      name,
      categoryId,
      active: true,
    };

    if (editingId) {
      await api.put(`/subcategories/${editingId}`, data);
      alert("Cập nhật danh mục con thành công");
    } else {
      await api.post("/subcategories", data);
      alert("Thêm danh mục con thành công");
    }

    resetForm();
    loadSubCategories();
  };

  const editSubCategory = (sub) => {
    setEditingId(sub.id);
    setName(sub.name);
    setCategoryId(sub.categoryId);
  };

  const deleteSubCategory = async (id) => {
    if (confirm("Bạn có chắc muốn xóa danh mục con này không?")) {
      await api.delete(`/subcategories/${id}`);
      alert("Xóa danh mục con thành công");
      loadSubCategories();
    }
  };

  const getCategoryName = (id) => {
    return categories.find((c) => c.id === id)?.name || "Không rõ";
  };

  return (
    <div>
      <h1>Quản lý danh mục con</h1>

      <div className="admin-form">
        <input
          placeholder="Tên danh mục con"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">Chọn danh mục cha</option>
          {categories.map((category) => (
            <option value={category.id} key={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <button onClick={saveSubCategory}>
          {editingId ? "Cập nhật" : "Thêm danh mục con"}
        </button>

        {editingId && <button onClick={resetForm}>Hủy</button>}
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Tên danh mục con</th>
            <th>Danh mục cha</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {subCategories.map((sub) => (
            <tr key={sub.id}>
              <td>{sub.name}</td>
              <td>{getCategoryName(sub.categoryId)}</td>
              <td>
                <button onClick={() => editSubCategory(sub)}>Sửa</button>
                <button onClick={() => deleteSubCategory(sub.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminSubCategories;