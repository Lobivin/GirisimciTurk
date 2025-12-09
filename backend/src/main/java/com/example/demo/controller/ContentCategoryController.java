package com.example.demo.controller;
import com.example.demo.dto.ApiResponse;
import com.example.demo.dto.ContentCategoryRequest;
import com.example.demo.dto.ContentCategoryResponse;
import com.example.demo.service.ContentCategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/contentcategories")
@RequiredArgsConstructor
public class ContentCategoryController {
    private final ContentCategoryService contentCategoryService;

    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ContentCategoryResponse> createCategory(@Valid @RequestBody ContentCategoryRequest request) {
        ContentCategoryResponse response = contentCategoryService.createCategory(request);
        return new ApiResponse<>(true, "Category created successfully", response);
    }

    @GetMapping
    public ApiResponse<List<ContentCategoryResponse>> getAllCategories() {
        List<ContentCategoryResponse> categories = contentCategoryService.getAllCategories();
        return new ApiResponse<>(true, "Categories fetched", categories);
    }

    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCategory(@PathVariable Long id) {
        contentCategoryService.deleteCategory(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Category deleted successfully", null));
    }

    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ContentCategoryResponse>> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody ContentCategoryRequest request) {
        ContentCategoryResponse response = contentCategoryService.updateCategory(id, request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Category updated successfully", response));
    }
}
