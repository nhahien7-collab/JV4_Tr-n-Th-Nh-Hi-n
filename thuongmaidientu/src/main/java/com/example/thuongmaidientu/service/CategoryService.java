package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.entity.Category;
import com.example.thuongmaidientu.repository.CategoryRepository;
import com.example.thuongmaidientu.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;
    @Autowired
    private ProductRepository productRepository;

    public Category create(Category category) {
        category.setActive(true);
        return categoryRepository.save(category);
    }

    public List<Category> getAll() {
        return categoryRepository.findAll();
    }

    public Category update(String id, Category category) {
        Category existing = categoryRepository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setName(category.getName());
        existing.setDescription(category.getDescription());
        existing.setActive(category.getActive());

        return categoryRepository.save(existing);
    }

    public String delete(String id) {

        if (productRepository.existsByCategoryId(id)) {
            return "Không thể xóa vì danh mục vẫn còn sản phẩm.";
        }

        categoryRepository.deleteById(id);

        return "Xóa thành công.";

    }
}