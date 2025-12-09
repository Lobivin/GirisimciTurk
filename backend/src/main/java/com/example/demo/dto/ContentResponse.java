package com.example.demo.dto;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
public class ContentResponse {
    private Long id;
    private String title;
    private String description;
    private BigDecimal price;
    private Set<String> categories;
    private String createdBy;
    private LocalDateTime createdAt;
}