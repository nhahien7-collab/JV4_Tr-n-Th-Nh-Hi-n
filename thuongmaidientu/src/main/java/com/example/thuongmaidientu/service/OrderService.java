package com.example.thuongmaidientu.service;

import com.example.thuongmaidientu.entity.Cart;
import com.example.thuongmaidientu.entity.CartItem;
import com.example.thuongmaidientu.entity.Order;
import com.example.thuongmaidientu.entity.OrderItem;
import com.example.thuongmaidientu.entity.User;
import com.example.thuongmaidientu.repository.CartRepository;
import com.example.thuongmaidientu.repository.OrderRepository;
import com.example.thuongmaidientu.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public Order createOrder(String userId) {
        Cart cart = cartRepository.findByUserId(userId).orElse(null);

        if (cart == null || cart.getItems().isEmpty()) {
            return null;
        }

        Order order = new Order();
        order.setUserId(userId);
        order.setStatus("PENDING");

        for (CartItem cartItem : cart.getItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setProductId(cartItem.getProductId());
            orderItem.setQuantity(cartItem.getQuantity());
            order.getItems().add(orderItem);
        }

        Order savedOrder = orderRepository.save(order);

        User user = userRepository.findById(userId).orElse(null);

        if (user != null) {
            emailService.sendOrderEmail(
                    user.getEmail(),
                    user.getFullName(),
                    savedOrder
            );
        }

        cart.getItems().clear();
        cartRepository.save(cart);

        return savedOrder;
    }

    public List<Order> getOrdersByUser(String userId) {
        return orderRepository.findByUserId(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }


    public Order updateStatus(String id, String status) {
        Order order = orderRepository.findById(id).orElse(null);

        if (order == null) {
            return null;
        }

        if (!status.equals("CONFIRMED") && !status.equals("CANCELLED")) {
            throw new RuntimeException("Trạng thái không hợp lệ");
        }

        order.setStatus(status);
        return orderRepository.save(order);
    }
}