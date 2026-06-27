package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.entity.Cart;
import com.example.thuongmaidientu.entity.CartItem;
import com.example.thuongmaidientu.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.thuongmaidientu.entity.Product;
import com.example.thuongmaidientu.repository.ProductRepository;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    public Cart addToCart(String userId, CartItem item) {

        Product product = productRepository.findById(item.getProductId()).orElse(null);

        if (product == null) {
            return null;
        }

        item.setProductName(product.getName());
        item.setPrice(product.getPrice());
        item.setImageUrl(product.getImageUrl());

        Cart cart = cartRepository.findByUserId(userId)
                .orElse(new Cart());

        cart.setUserId(userId);
        cart.getItems().add(item);

        return cartRepository.save(cart);
    }

    public Cart getCart(String userId) {

        return cartRepository.findByUserId(userId)
                .orElse(null);
    }

    public String clearCart(String userId) {

        Cart cart = cartRepository.findByUserId(userId)
                .orElse(null);

        if (cart == null) {
            return "Không tìm thấy giỏ hàng";
        }

        cart.getItems().clear();

        cartRepository.save(cart);

        return "Đã xóa giỏ hàng";
    }
    public Cart updateQuantity(String userId, String productId, Integer quantity) {
        Cart cart = cartRepository.findByUserId(userId).orElse(null);

        if (cart == null) return null;

        for (CartItem item : cart.getItems()) {
            if (item.getProductId().equals(productId)) {
                item.setQuantity(quantity);
                break;
            }
        }

        return cartRepository.save(cart);
    }
    public Cart removeItem(String userId, String productId) {
        Cart cart = cartRepository.findByUserId(userId).orElse(null);

        if (cart == null) return null;

        cart.getItems().removeIf(item -> item.getProductId().equals(productId));

        return cartRepository.save(cart);
    }
    @Autowired
    private ProductRepository productRepository;
}