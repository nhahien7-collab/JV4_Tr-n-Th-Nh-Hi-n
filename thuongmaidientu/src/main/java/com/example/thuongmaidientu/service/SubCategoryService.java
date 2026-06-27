package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.entity.SubCategory;
import com.example.thuongmaidientu.repository.SubCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SubCategoryService {

    @Autowired
    private SubCategoryRepository subCategoryRepository;

    public SubCategory create(SubCategory subCategory) {
        subCategory.setActive(true);
        return subCategoryRepository.save(subCategory);
    }

    public List<SubCategory> getAll() {
        return subCategoryRepository.findAll();
    }

    public List<SubCategory> getByCategory(String categoryId) {
        return subCategoryRepository.findByCategoryId(categoryId);
    }

    public SubCategory update(String id, SubCategory subCategory) {
        SubCategory old = subCategoryRepository.findById(id).orElseThrow();

        old.setName(subCategory.getName());
        old.setCategoryId(subCategory.getCategoryId());
        old.setActive(subCategory.getActive());

        return subCategoryRepository.save(old);
    }

    public String delete(String id) {
        subCategoryRepository.deleteById(id);
        return "Xóa danh mục nhỏ thành công";
    }
}