package com.mall.backend.controller;

import com.mall.backend.entity.*;
import com.mall.backend.repository.*;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin
public class OrderController {

    private final CartItemRepository cartRepo;
    private final ProductRepository productRepo;
    private final OrderRepository orderRepo;
    private final OrderItemRepository orderItemRepo;

    public OrderController(
            CartItemRepository cartRepo,
            ProductRepository productRepo,
            OrderRepository orderRepo,
            OrderItemRepository orderItemRepo) {

        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
    }

    @PostMapping("/checkout")
    public void checkout() {

        List<CartItem> cartItems = cartRepo.findAll();

        Order order = new Order();

        int total = 0;

        order = orderRepo.save(order);

        for (CartItem cartItem : cartItems) {

            Product product = productRepo.findById(cartItem.getProductId()).orElse(null);

            if (product == null) continue;

            OrderItem item = new OrderItem();

            item.setOrder(order);
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setPrice(product.getPrice());
            item.setQuantity(cartItem.getQuantity());

            orderItemRepo.save(item);

            total += product.getPrice() * cartItem.getQuantity();
        }

        order.setTotalPrice(total);
        orderRepo.save(order);

        cartRepo.deleteAll();
    }
}