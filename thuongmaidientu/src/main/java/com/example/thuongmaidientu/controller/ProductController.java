package com.example.thuongmaidientu.controller;

import com.example.thuongmaidientu.entity.Product;
import com.example.thuongmaidientu.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @PostMapping
    public Product create(@RequestBody Product product) {
        return productService.create(product);
    }

    @GetMapping
    public List<Product> getAll() {
        return productService.getAll();
    }

    @PutMapping("/{id}")
    public Product update(@PathVariable String id,
                          @RequestBody Product product) {
        return productService.update(id, product);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        return productService.delete(id);
    }

    @GetMapping("/search")
    public List<Product> searchProduct(@RequestParam String name) {
        return productService.searchByName(name);
    }

    @GetMapping("/category/{categoryId}")
    public List<Product> getByCategory(@PathVariable String categoryId) {
        return productService.getByCategory(categoryId);
    }

    @GetMapping("/{id}")
    public Product getById(@PathVariable String id) {
        return productService.getById(id);
    }
    @GetMapping("/subcategory/{subCategoryId}")
    public List<Product> getBySubCategory(@PathVariable String subCategoryId) {
        return productService.getBySubCategory(subCategoryId);
    }
    @GetMapping("/page")
    public Page<Product> getProductsPaged(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "8") int size) {

        return productService.getProductsPaged(page, size);
    }

    @GetMapping("/search-page")
    public Page<Product> searchPaged(
            @RequestParam String name,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "8") int size) {

        return productService.searchPaged(name, page, size);
    }
}