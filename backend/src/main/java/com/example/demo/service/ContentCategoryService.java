package com.example.demo.service;

import com.example.demo.dto.ContentCategoryRequest;
import com.example.demo.dto.ContentCategoryResponse;
import com.example.demo.entity.ContentCategory;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ConflictException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ContentCategoryRepository;
import com.example.demo.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContentCategoryService {
    private final ContentCategoryRepository contentCategoryRepository;
    private final UserRepository userRepository;

    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ContentCategoryResponse createCategory(ContentCategoryRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        ContentCategory category = new ContentCategory();
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        category.setCreatedBy(currentUser.getId());

        ContentCategory savedCategory = contentCategoryRepository.save(category);
        return mapToResponse(savedCategory);
    }

    private ContentCategoryResponse mapToResponse(ContentCategory category) {
        ContentCategoryResponse response = new ContentCategoryResponse();
        response.setId(category.getId());
        response.setName(category.getName());
        response.setDescription(category.getDescription());
        return response;
    }

    public List<ContentCategoryResponse> getAllCategories() {
        List<ContentCategory> categories = contentCategoryRepository.findAll();
        return categories.stream().map(this::mapToResponse).toList();
    }

    @Transactional
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public void deleteCategory(Long categoryId) {
        ContentCategory category = contentCategoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        if (!category.getRelationships().isEmpty()) {
            throw new ConflictException("Cannot delete category with associated content");
        }

        contentCategoryRepository.delete(category);
    }

    @Transactional
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ContentCategoryResponse updateCategory(Long id, ContentCategoryRequest request) {
        ContentCategory category = contentCategoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        if (request.getName() != null && !request.getName().isBlank()) {
            category.setName(request.getName());
        }
        if (request.getDescription() != null) {
            category.setDescription(request.getDescription());
        }

        ContentCategory updatedCategory = contentCategoryRepository.save(category);
        return mapToResponse(updatedCategory);
    }

}
