package com.example.demo.repository;

import com.example.demo.entity.ContentCategoryRelationship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ContentCategoryRelationshipRepository extends JpaRepository<ContentCategoryRelationship, Long> {

    @Query("SELECT ccr.category.id FROM ContentCategoryRelationship ccr WHERE ccr.content.id = :contentId")
    List<Long> findCategoryIdsByContentId(@Param("contentId") Long contentId);
}