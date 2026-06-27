package com.example.thuongmaidientu.repository;

import com.example.thuongmaidientu.entity.Order;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface OrderRepository extends MongoRepository<Order, String> {

    List<Order> findByUserId(String userId);
    boolean existsByItemsProductId(String productId);

}