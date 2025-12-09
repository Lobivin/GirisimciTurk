package com.example.demo.service;
import com.example.demo.dto.PurchaseRequest;
import com.example.demo.dto.PurchaseResponse;
import com.example.demo.entity.Purchase;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ConflictException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ContentRepository;
import com.example.demo.repository.PurchaseRepository;
import com.example.demo.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PurchaseService {
    private final PurchaseRepository purchaseRepository;
    private final UserRepository userRepository;
    private final ContentRepository contentRepository;
    private final PayTrService payTrService;


    public PurchaseResponse purchaseContent(Long contentId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        var user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        var content = contentRepository.findById(contentId)
                .orElseThrow(() -> new ResourceNotFoundException("Content not found"));


        boolean alreadyPurchased = purchaseRepository.existsByUserIdAndContentId(user.getId(), contentId);
        if (alreadyPurchased) {
            throw new ConflictException("Content already purchased");
        }

        Purchase purchase = new Purchase();
        purchase.setUserId(user.getId());
        purchase.setContentId(content.getId());
        purchase.setPrice(content.getPrice());
        purchase.setPurchasedAt(LocalDateTime.now());

        purchaseRepository.save(purchase);
        return mapToResponse(purchase);
    }
    public Page<PurchaseResponse> getUserPurchases(Long userId, Pageable pageable) {
        return purchaseRepository.findAllByUserId(userId, pageable)
                .map(this::mapToResponse);
    }


    @Transactional
    public PurchaseResponse purchaseWithPayTr(PurchaseRequest request, String username, String userIp) throws Exception {
        User user = userRepository.findByEmail(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        var content = contentRepository.findById(request.getContentId())
                .orElseThrow(() -> new ResourceNotFoundException("Content not found"));

        boolean alreadyPurchased = purchaseRepository.existsByUserIdAndContentId(user.getId(), content.getId());
        if (alreadyPurchased) {
            throw new ConflictException("Bu içeriği zaten satın aldınız.");
        }

        String payTrToken = payTrService.initPayment(user, content.getPrice(), content.getId(), userIp);

        Purchase purchase = new Purchase();
        purchase.setUserId(user.getId());
        purchase.setContentId(content.getId());
        purchase.setPrice(content.getPrice());
        purchase.setPurchasedAt(LocalDateTime.now());
        purchaseRepository.save(purchase);

        PurchaseResponse response = new PurchaseResponse();
        response.setId(purchase.getId());
        response.setContentId(content.getId());
        response.setPrice(content.getPrice());
        response.setPurchasedAt(purchase.getPurchasedAt());
        response.setPayTrToken(payTrToken);
        return response;
    }

    private PurchaseResponse mapToResponse(Purchase purchase) {
        PurchaseResponse response = new PurchaseResponse();
        response.setId(purchase.getId());
        response.setContentId(purchase.getContentId());
        response.setPrice(purchase.getPrice());
        response.setPurchasedAt(purchase.getPurchasedAt());
        return response;
    }
    @Transactional
    public void deletePurchase(Long purchaseId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Purchase purchase = purchaseRepository.findById(purchaseId)
                .orElseThrow(() -> new ResourceNotFoundException("Purchase not found"));

        if (!purchase.getUserId().equals(currentUser.getId())) {
            throw new BadRequestException("You are not authorized to delete this purchase");
        }

        purchaseRepository.delete(purchase);
    }
    @Transactional
    public PurchaseResponse updatePurchase(Long id, PurchaseRequest request, Long userId) {
        Purchase purchase = purchaseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Purchase not found"));

        if (!purchase.getUserId().equals(userId)) {
            throw new BadRequestException("You are not authorized to update this purchase");
        }

        if (request.getContentId() != null) {
            purchase.setContentId(request.getContentId());
        }

        Purchase updatedPurchase = purchaseRepository.save(purchase);
        return mapToResponse(updatedPurchase);
    }
}