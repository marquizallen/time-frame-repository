package com.nexcel.NexcelWebApp.web.api.Likes;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.nexcel.NexcelWebApp.models.Likes;
import com.nexcel.NexcelWebApp.models.REST.LikesResponse;

import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;

@RequestMapping("/api")
@RestController
@RequiredArgsConstructor
public class RestLikesController {
	
	private final LikesService service;
	
	@GetMapping("/retrieveLikers/{postId}")
	public ResponseEntity<List<Likes>>showLikers(@PathVariable long postId){
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String username = authentication.getName();
		UUID userId = service.retrieveUserId(username);
	
		service.doesLikerExist(userId, postId);
		return ResponseEntity.ok(service.getLikersById(postId));
	}
	
	@GetMapping("/likersFromProfile/{postId}")
	public ResponseEntity<LikesResponse> showLikersFromProfile(@PathVariable long postId){

	    Authentication authentication =
	            SecurityContextHolder.getContext().getAuthentication();

	    String username = authentication.getName();
	    UUID userId = service.retrieveUserId(username);

	    boolean liked = service.doesLikerExist(userId, postId);

	    LikesResponse response = new LikesResponse();

	    response.setLikers(service.getLikersById(postId));
	    response.setLikedByCurrentUser(liked);
	    
	    
	    System.out.println(postId);
	    System.out.println("Username from RESTLIKES: " + username);
	    System.out.println("User Id FROM RESTLIKES: " + userId);
	    System.out.println(liked);

	    return ResponseEntity.ok(response);
	}
	
	
	@PostMapping("/likeContent")
	public ResponseEntity<Void> likeThisContent(@RequestBody Likes likes){

	    Authentication authentication =
	            SecurityContextHolder.getContext().getAuthentication();

	    String username = authentication.getName();

	    UUID userId = service.retrieveUserId(username);

	    boolean alreadyLiked = service.doesLikerExist(
	            userId,
	            likes.getPostId()
	    );

	    if(alreadyLiked) {
	        return ResponseEntity.badRequest().build();
	    }

	    service.likeContent(userId, likes.getPostId());

	    return ResponseEntity.ok().build();				
	}
	
	@DeleteMapping("/unlikeContent")
	public ResponseEntity<Void>unlikeContent (@RequestBody Likes likes) {
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String username = authentication.getName();
		
		UUID userId = service.retrieveUserId(username);
		service.unlikeContent(userId, likes.getPostId());
		
		
		return ResponseEntity.ok().build();
		
	}
	
}
