package com.example.demo.dto;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class PurchaseResponse {
    private Long id;
    private Long contentId;
    private BigDecimal price;
    private LocalDateTime purchasedAt;
    private String payTrToken;

}