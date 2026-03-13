package com.mall.backend.controller;

import com.mall.backend.entity.CartItem;
import com.mall.backend.entity.Product;
import com.mall.backend.repository.CartItemRepository;
import com.mall.backend.repository.ProductRepository;
import com.mall.backend.dto.CartItemResponse;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/cart")
@CrossOrigin
public class CartController {

    private final CartItemRepository cartRepo;
    private final ProductRepository productRepo;

    public CartController(CartItemRepository cartRepo, ProductRepository productRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
    }

    @GetMapping
    public List<CartItemResponse> getCart() {
        List<CartItem> items = cartRepo.findAll();
        return items.stream()
                .filter(item -> productRepo.findById(item.getProductId()).isPresent())
                .map(item -> {
                    Product product = productRepo.findById(item.getProductId()).orElse(null);
                    return new CartItemResponse(
                            item.getProductId(),
                            product.getName(),
                            product.getPrice(),
                            item.getQuantity()
                    );
                }).collect(Collectors.toList());
    }

    @PostMapping
    public CartItem addToCart(@RequestBody CartItem item) {
        return cartRepo.save(item);
    }

    @PutMapping("/{productId}")
    public void updateQuantity(@PathVariable Long productId, @RequestParam int quantity) {
        CartItem item = cartRepo.findByProductId(productId);
        if (item != null) {
            item.setQuantity(quantity);
            cartRepo.save(item);
        }
    }

    @DeleteMapping("/{productId}")
    public void deleteItem(@PathVariable Long productId) {
        CartItem item = cartRepo.findByProductId(productId);
        if (item != null) {
            cartRepo.delete(item);
        }
    }
}