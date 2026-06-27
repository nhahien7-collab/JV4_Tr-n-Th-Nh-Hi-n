package com.example.thuongmaidientu.repository;

import com.example.thuongmaidientu.entity.Category;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CategoryRepository extends MongoRepository<Category, String> {

}