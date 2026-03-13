package com.mall.backend.dto;

public class CartItemResponse {

    private Long productId;
    private String name;
    private Integer price;
    private Integer quantity;

    public CartItemResponse(Long productId, String name, Integer price, Integer quantity) {
        this.productId = productId;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    public Long getProductId() {
        return productId;
    }

    public String getName() {
        return name;
    }

    public Integer getPrice() {
        return price;
    }

    public Integer getQuantity() {
        return quantity;
    }
}