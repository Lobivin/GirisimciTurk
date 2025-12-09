package com.example.demo.service;

import com.example.demo.dto.ContentRequest;
import com.example.demo.entity.Content;
import com.example.demo.entity.ContentCategory;
import com.example.demo.entity.ContentCategoryRelationship;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ContentCategoryRepository;
import com.example.demo.repository.ContentRepository;
import com.example.demo.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class ContentService {
    private final ContentRepository contentRepository;
    private final UserRepository userRepository;
    private final ContentCategoryRepository contentCategoryRepository;

    public Page<Content> getAllContents(Pageable pageable) {
        return contentRepository.findAll(pageable);
    }

    public Content createContent(ContentRequest request, Long createdBy) {

        Set<ContentCategory> categories = new HashSet<>();
        if (request.getCategoryIds() != null) {
            for (Long categoryId : request.getCategoryIds()) {
                ContentCategory category = contentCategoryRepository.findById(categoryId)
                        .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + categoryId));
                categories.add(category);
            }
        }


        Content content = new Content();
        content.setTitle(request.getTitle());
        content.setDescription(request.getDescription());
        content.setPrice(request.getPrice());
        content.setCreatedBy(createdBy);
        content.setCreatedAt(LocalDateTime.now());
        content.setUpdatedAt(LocalDateTime.now());


        Set<ContentCategoryRelationship> relationships = new HashSet<>();
        for (ContentCategory category : categories) {
            ContentCategoryRelationship relationship = new ContentCategoryRelationship();
            relationship.setContent(content);
            relationship.setCategory(category);
            relationships.add(relationship);
        }
        content.setCategoryRelationships(relationships);

        return contentRepository.save(content);
    }
    @Transactional
    public void deleteContent(Long contentId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Content content = contentRepository.findById(contentId)
                .orElseThrow(() -> new ResourceNotFoundException("Content not found"));

        if (!content.getCreatedBy().equals(currentUser.getId())) {
            throw new BadRequestException("You are not authorized to delete this content");
        }

        content.getCategoryRelationships().clear();
        contentRepository.saveAndFlush(content);

        contentRepository.delete(content);
    }

    @Transactional
    public Content updateContent(Long id, ContentRequest request, Long userId) {
        Content content = contentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Content not found"));

        if (!content.getCreatedBy().equals(userId)) {
            throw new BadRequestException("You are not authorized to update this content");
        }

        if (request.getTitle() != null) {
            content.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            content.setDescription(request.getDescription());
        }
        if (request.getPrice() != null) {
            content.setPrice(request.getPrice());
        }

        content.setUpdatedAt(LocalDateTime.now());
        return contentRepository.save(content);
    }

}