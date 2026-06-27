package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.entity.Product;
import com.example.thuongmaidientu.repository.OrderRepository;
import com.example.thuongmaidientu.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    public Product create(Product product) {
        product.setActive(true);
        return productRepository.save(product);
    }

    public List<Product> getAll() {
        return productRepository.findAll();
    }

    // =================== PHÂN TRANG ===================

    public Page<Product> getProductsPaged(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findAll(pageable);
    }

    public Page<Product> searchPaged(String name, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findByNameContainingIgnoreCase(name, pageable);
    }

    // =================== CRUD ===================

    public Product update(String id, Product product) {

        Product existingProduct = productRepository.findById(id).orElse(null);

        if (existingProduct == null) {
            return null;
        }

        existingProduct.setName(product.getName());
        existingProduct.setDescription(product.getDescription());
        existingProduct.setPrice(product.getPrice());
        existingProduct.setQuantity(product.getQuantity());
        existingProduct.setCategoryId(product.getCategoryId());
        existingProduct.setSubCategoryId(product.getSubCategoryId());
        existingProduct.setImageUrl(product.getImageUrl());
        existingProduct.setActive(product.getActive());

        return productRepository.save(existingProduct);
    }

    public String delete(String id) {

        if (orderRepository.existsByItemsProductId(id)) {
            return "Không thể xóa vì sản phẩm đã phát sinh đơn hàng.";
        }

        productRepository.deleteById(id);

        return "Đã xóa sản phẩm.";
    }

    // =================== TÌM KIẾM ===================

    public List<Product> searchByName(String name) {
        return productRepository.findByNameContainingIgnoreCase(name);
    }

    public List<Product> getByCategory(String categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public List<Product> getBySubCategory(String subCategoryId) {
        return productRepository.findBySubCategoryId(subCategoryId);
    }

    public Product getById(String id) {
        return productRepository.findById(id).orElse(null);
    }
}