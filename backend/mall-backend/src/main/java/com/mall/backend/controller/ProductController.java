package com.mall.backend.controller;

import com.mall.backend.entity.CartItem;
import com.mall.backend.entity.Product;
import com.mall.backend.repository.CartItemRepository;
import com.mall.backend.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/products")
public class ProductController {

    private final ProductRepository productRepository;
    private final CartItemRepository cartRepo;

    public ProductController(ProductRepository productRepository, CartItemRepository cartRepo) {
        this.productRepository = productRepository;
        this.cartRepo = cartRepo;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return productRepository.save(product);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        CartItem cartItem = cartRepo.findByProductId(id);
        if (cartItem != null) {
            cartRepo.delete(cartItem);
        }
        productRepository.deleteById(id);
    }
}