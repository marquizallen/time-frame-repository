package com.nexcel.NexcelWebApp.web.api.Profile;

import java.io.IOException;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.nexcel.NexcelWebApp.models.Posts;
import com.nexcel.NexcelWebApp.models.REST.PostWithContents;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

@RestController
@RequestMapping("/api/usercontents")

public class RestUserProfileController {
	
	private final JDBCUserRepository repo;
	private final ProfileService profileService;
	private final Cloudinary cloudinary;
	
	public RestUserProfileController(JDBCUserRepository repo, ProfileService profileService, Cloudinary cloudinary) {
		this.repo = repo;
		this.profileService = profileService;
		this.cloudinary = cloudinary;
	}
	
	@GetMapping
	public ResponseEntity<List<PostWithContents>>getUserContents(Authentication authentication) {
		
		UUID userId = repo.findByUser(authentication.getName()).getId();
		
		List<Long>postIds = repo.retrievePostIds(userId);
			
		if (postIds.isEmpty() || postIds == null) {
	        return ResponseEntity.ok(Collections.emptyList());
	    }
		
		
		List<Posts>contents = repo.displayContents(postIds);
	
		Map<Long, List<Posts>> grouped = contents.stream()
		        .collect(Collectors.groupingBy(Posts::getPostId));

		    List<PostWithContents> result = grouped.entrySet().stream()
		        .map(entry -> new PostWithContents(
		            entry.getKey(),
		            userId,
		            entry.getValue()
		        ))
		        .toList();

		    return ResponseEntity.ok(result);
		
		
	}
	
	@GetMapping("/{postId}")
	public ResponseEntity<String> getPostCaption(@PathVariable long postId) {
	    String postCaption = repo.getPostCaption(postId);
	    return ResponseEntity.ok(postCaption);
	}
	@GetMapping("/profilePicture")
	public ResponseEntity<String>getProfilePicture(Authentication authentication){
		UUID userId = repo.findByUser(authentication.getName()).getId();
		String profilePicture = profileService.displayProfilePhoto(userId);
		
		return ResponseEntity.ok(profilePicture);
		
	} 
	
	
	@DeleteMapping("/{postId}")
	public ResponseEntity<Void>deletePost(@PathVariable long postId) {
		
		profileService.deletePost(postId);
		profileService.deletePostsFromPostblock(postId);
		profileService.deletePostsFromComments(postId);
		profileService.deletePostsFromLikes(postId);
		
		return ResponseEntity.ok().build();
		
		
	}
	
	

	
}
