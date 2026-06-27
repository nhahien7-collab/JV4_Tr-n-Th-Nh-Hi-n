package com.example.thuongmaidientu.repository;

import com.example.thuongmaidientu.entity.Product;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProductRepository extends MongoRepository<Product, String> {

    // Dùng cho API cũ không phân trang
    List<Product> findByNameContainingIgnoreCase(String name);

    List<Product> findByCategoryId(String categoryId);

    List<Product> findBySubCategoryId(String subCategoryId);

    // Dùng cho API mới có phân trang
    Page<Product> findByNameContainingIgnoreCase(String name, Pageable pageable);

    Page<Product> findByCategoryId(String categoryId, Pageable pageable);

    Page<Product> findBySubCategoryId(String subCategoryId, Pageable pageable);

    boolean existsByCategoryId(String categoryId);
}