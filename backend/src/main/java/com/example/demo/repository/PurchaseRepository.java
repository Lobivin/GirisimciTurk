package com.example.demo.repository;

import com.example.demo.entity.Purchase;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PurchaseRepository extends JpaRepository<Purchase, Long> {

    Page<Purchase> findAllByUserId(Long userId, Pageable pageable);
    List<Purchase> findAllByUserId(Long userId);
    boolean existsByUserIdAndContentId(Long userId, Long contentId);
}
