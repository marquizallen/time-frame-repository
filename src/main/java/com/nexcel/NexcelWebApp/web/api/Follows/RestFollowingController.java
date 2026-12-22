package com.nexcel.NexcelWebApp.web.api.Follows;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.nexcel.NexcelWebApp.models.REST.FollowResponse;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;

@RequestMapping ("/api")
@RestController
@RequiredArgsConstructor
public class RestFollowingController {
	
	private final FollowingService service;
	
	
	
	@PostMapping("/followUser")
	public ResponseEntity<Void>followUser(@RequestParam String username) {
		System.out.println(username);	
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String currentUser = authentication.getName();
		UUID userId = service.retrieveUserId(currentUser); 
   
		UUID otherUserId = service.otherUserId(username);
		
		System.out.println("Other User ID: " + otherUserId);
		service.followUser(userId, otherUserId, LocalDateTime.now());
		return ResponseEntity.ok().build();		
	}
	
	
	@DeleteMapping("/unfollowUser")
	public ResponseEntity<Void>unfollowUser(@RequestParam String username){
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String currentUser = authentication.getName();
		UUID currentUserId = service.retrieveUserId(currentUser);
		
		UUID otherUserId = service.otherUserId(username);
		
		service.unfollowUser(currentUserId, otherUserId);
		return ResponseEntity.ok().build();
	}
	
	
	@GetMapping("/userFollowers")
	public ResponseEntity<List<String>>userFollowers(@RequestParam String username){
		UUID otherUserId = service.otherUserId(username);
		List<String>followers = service.getFollowersUsernames(otherUserId);
		
		System.out.println("Followers: " + followers);
		return ResponseEntity.ok(followers);
	}
	
	
	@GetMapping("/userFollowing")
	public ResponseEntity<List<String>>userFollowing(@RequestParam String username){
		UUID otherUserId = service.otherUserId(username);
		List<String>following = service.getFollowingUsernames(otherUserId);
		
		System.out.println("Following: " + following);
		return ResponseEntity.ok(following);
		
	}
	
	@GetMapping("/isFollowing")
	public ResponseEntity<FollowResponse>isUserFollowed(@RequestParam String username) {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		
		UUID currentUserId = service.retrieveUserId(authentication.getName());
		UUID otherUser = service.otherUserId(username);
		
		boolean followed = service.isFollowing(currentUserId, otherUser);
		
		FollowResponse response = new FollowResponse();
		
		response.setFollowing(service.getUserFollowersId(currentUserId));
		response.setFollowedByCurrentUser(followed);
		
		return ResponseEntity.ok(response);
		
		
		
	}
}
