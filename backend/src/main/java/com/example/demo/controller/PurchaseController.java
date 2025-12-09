package com.example.demo.controller;
import com.example.demo.dto.ApiResponse;
import com.example.demo.dto.PurchaseRequest;
import com.example.demo.dto.PurchaseResponse;
import com.example.demo.entity.User;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.PurchaseService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/purchases")
public class PurchaseController {

    private final PurchaseService purchaseService;
    private final UserRepository userRepository;

    @Autowired
    public PurchaseController(PurchaseService purchaseService, UserRepository userRepository) {
        this.purchaseService = purchaseService;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<PurchaseResponse>> purchaseContent(@RequestBody PurchaseRequest request) {
        PurchaseResponse response = purchaseService.purchaseContent(request.getContentId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Purchase successful", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<PurchaseResponse>>> getMyPurchases(Pageable pageable) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Page<PurchaseResponse> purchases = purchaseService.getUserPurchases(user.getId(), pageable);
        return ResponseEntity.ok(new ApiResponse<>(true, "Purchases retrieved", purchases));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deletePurchase(@PathVariable Long id) {
        purchaseService.deletePurchase(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Purchase deleted successfully", null));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<PurchaseResponse>> updatePurchase(
            @PathVariable Long id,
            @RequestBody PurchaseRequest request) {

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        PurchaseResponse response = purchaseService.updatePurchase(id, request, currentUser.getId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Purchase updated successfully", response));
    }

    @PostMapping("/paytr")
    public ResponseEntity<ApiResponse<PurchaseResponse>> purchaseWithPayTr(
            @RequestBody PurchaseRequest request, HttpServletRequest httpServletRequest) throws Exception {

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        String userIp = httpServletRequest.getRemoteAddr();

        PurchaseResponse response = purchaseService.purchaseWithPayTr(request, username, userIp);

        return ResponseEntity.ok(new ApiResponse<>(true, "PayTR purchase successfully completed.", response));
    }
}