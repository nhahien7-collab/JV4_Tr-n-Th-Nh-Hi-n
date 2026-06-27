package com.example.thuongmaidientu.controller;

import com.example.thuongmaidientu.entity.SubCategory;
import com.example.thuongmaidientu.service.SubCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subcategories")
public class SubCategoryController {

    @Autowired
    private SubCategoryService subCategoryService;

    @PostMapping
    public SubCategory create(@RequestBody SubCategory subCategory) {
        return subCategoryService.create(subCategory);
    }

    @GetMapping
    public List<SubCategory> getAll() {
        return subCategoryService.getAll();
    }

    @GetMapping("/category/{categoryId}")
    public List<SubCategory> getByCategory(@PathVariable String categoryId) {
        return subCategoryService.getByCategory(categoryId);
    }

    @PutMapping("/{id}")
    public SubCategory update(@PathVariable String id, @RequestBody SubCategory subCategory) {
        return subCategoryService.update(id, subCategory);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        return subCategoryService.delete(id);
    }
}