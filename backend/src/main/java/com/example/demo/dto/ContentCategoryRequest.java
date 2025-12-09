package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContentCategoryRequest {
    @NotBlank(message = "Category name is required")
    private String name;
    private String description;
}