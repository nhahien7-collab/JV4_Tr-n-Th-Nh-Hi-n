package com.example.thuongmaidientu.controller;

import com.example.thuongmaidientu.entity.Cart;
import com.example.thuongmaidientu.entity.CartItem;
import com.example.thuongmaidientu.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/{userId}")
    public Cart addToCart(@PathVariable String userId,
                          @RequestBody CartItem item) {

        return cartService.addToCart(userId, item);
    }

    @GetMapping("/{userId}")
    public Cart getCart(@PathVariable String userId) {

        return cartService.getCart(userId);
    }

    @DeleteMapping("/{userId}")
    public String clearCart(@PathVariable String userId) {

        return cartService.clearCart(userId);
    }
    @PutMapping("/{userId}/{productId}")
    public Cart updateQuantity(
            @PathVariable String userId,
            @PathVariable String productId,
            @RequestParam Integer quantity
    ) {
        return cartService.updateQuantity(userId, productId, quantity);
    }
    @DeleteMapping("/{userId}/{productId}")
    public Cart removeItem(
            @PathVariable String userId,
            @PathVariable String productId
    ) {
        return cartService.removeItem(userId, productId);
    }
}