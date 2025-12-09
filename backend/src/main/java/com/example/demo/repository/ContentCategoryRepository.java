package com.example.demo.repository;

import com.example.demo.entity.ContentCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ContentCategoryRepository extends JpaRepository<ContentCategory, Long> {
    Optional<ContentCategory> findByName(String name);
    Optional<ContentCategory> findById(Long id);
}