package com.example.thuongmaidientu.repository;

import com.example.thuongmaidientu.entity.SubCategory;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface SubCategoryRepository extends MongoRepository<SubCategory, String> {
    List<SubCategory> findByCategoryId(String categoryId);
}