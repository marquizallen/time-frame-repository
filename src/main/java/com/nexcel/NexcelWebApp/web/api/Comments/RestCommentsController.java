package com.nexcel.NexcelWebApp.web.api.Comments;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;


import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.nexcel.NexcelWebApp.models.Comments;
import com.nexcel.NexcelWebApp.models.IDNumber;
import com.nexcel.NexcelWebApp.models.REST.CommentDto;
import com.nexcel.NexcelWebApp.web.api.Comments.ModelRequests.DeleteCommentRequest;

import lombok.RequiredArgsConstructor;

import com.nexcel.NexcelWebApp.repository.Services.UserService;


@RequiredArgsConstructor
@RestController
@RequestMapping("/api")
public class RestCommentsController {
	private final RestCommentsService commentsService;
	private final UserService userService;

	@PostMapping("/submitComment")
	public ResponseEntity<Void>submitComment(@RequestBody CommentDto commentDto) {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String username = authentication.getName();
		UUID userId = userService.getUserId(username);
		
		commentsService.submitComment(
				userId, 
				commentDto.getComment(), 
				LocalDateTime.now(), 
				LocalDateTime.now(), 
				commentDto.getPostId(),
				IDNumber.generateID());
		
		return ResponseEntity.ok().build();			
		}
	
	@GetMapping("/displayComments/{postId}")
	public ResponseEntity<List<Comments>>showComments(@PathVariable long postId) {
		System.out.println("HIT CONTROLLER: " + postId);
		List<Comments>comments = commentsService.getCommentsByPostId(postId);
		return ResponseEntity.ok(comments);			
	}
	
	
	@DeleteMapping("/deleteComment")
	public ResponseEntity<Void>deleteComment(@RequestBody DeleteCommentRequest request) {
		commentsService.deleteComment(request.getCommentId());
		return ResponseEntity.ok().build();
		
	}
	
	
}
 