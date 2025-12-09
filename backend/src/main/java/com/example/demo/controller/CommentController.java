package com.example.demo.controller;

import com.example.demo.dto.ApiResponse;
import com.example.demo.dto.CommentRequest;
import com.example.demo.dto.CommentResponse;
import com.example.demo.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/comments")
@RequiredArgsConstructor
public class CommentController {
    private final CommentService commentService;

    @PostMapping
    public ResponseEntity<ApiResponse<CommentResponse>> createComment(@RequestBody CommentRequest request) {
        CommentResponse response = commentService.createComment(request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Comment created", response));
    }

    @GetMapping("/content/{contentId}")
    public ResponseEntity<ApiResponse<Page<CommentResponse>>> getCommentsByContent(
            @PathVariable Long contentId,
            Pageable pageable
    ) {
        Page<CommentResponse> comments = commentService.getCommentsByContent(contentId, pageable);
        return ResponseEntity.ok(new ApiResponse<>(true, "Comments retrieved", comments));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CommentResponse>> updateComment(
            @PathVariable Long id,
            @RequestBody CommentRequest request
    ) {
        CommentResponse updatedComment = commentService.updateComment(id, request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Comment updated", updatedComment));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteComment(@PathVariable Long id) {
        commentService.deleteComment(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Comment deleted successfully", null));
    }
}