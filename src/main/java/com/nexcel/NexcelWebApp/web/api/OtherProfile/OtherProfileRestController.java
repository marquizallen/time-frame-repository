package com.nexcel.NexcelWebApp.web.api.OtherProfile;


import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.RequestParam;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.nexcel.NexcelWebApp.models.Posts;
import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.models.REST.PostWithContents;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.repository.Services.ContentsService;

import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/api/otherUserContents")
public class OtherProfileRestController {
	
	private final JDBCUserRepository repo;
	private final OtherProfileService service;
	
	public OtherProfileRestController(JDBCUserRepository repo, OtherProfileService service) {
		this.repo = repo;
		this.service = service;
	}
	
	@GetMapping
	public ResponseEntity<List<PostWithContents>>getOtherUserContents(@RequestParam String username) {
		UserAccount user = repo.findByUser(username);
		UUID userId = user.getId();
		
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
	public ResponseEntity<String>getProfilePicture(@RequestParam String username) {
		UUID userId = repo.retrieveUserId(username);	
		String profilePicture = service.getProfilePictureById(userId);
		
		if (profilePicture == null || userId == null) {
		    return ResponseEntity.notFound().build();
		} else {
		return ResponseEntity.ok(profilePicture);
		}
	}

}
 