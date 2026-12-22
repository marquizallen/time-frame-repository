package com.nexcel.NexcelWebApp.web.api.Contents;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.nexcel.NexcelWebApp.models.Posts;
import com.nexcel.NexcelWebApp.models.REST.PostWithContents;


import com.nexcel.NexcelWebApp.web.api.Follows.FollowingService;
import com.nexcel.NexcelWebApp.repository.Services.ContentsService;
import com.nexcel.NexcelWebApp.repository.Services.UserService;


@RestController
@RequestMapping("/api/contents")
public class DisplayUserContentsApi {
	private final FollowingService followService;
	private final ContentsService contentsService;
	private final UserService userService;
	
	public DisplayUserContentsApi (
			FollowingService followService,
			ContentsService contentsService,
			UserService userService
			) 
	{
		this.followService = followService;
		this.contentsService = contentsService;
		this.userService = userService;
	}
	
	/*
	@GetMapping
	public ResponseEntity<List<PostWithContents>> getUserContents(Authentication authentication) {
	    UUID userId = userService.getUserId(authentication.getName());
	    
	    
	    List<UUID>followingUuids = followService.getUserFollowingId(userId);
	    List<Long>followingPostsIds = followService.getFollowingPostIds(followingUuids);
	    List<Posts>contents = contentsService.displayContents(followingPostsIds);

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
	*/
	
	
	@GetMapping("/mainFeed")
	public ResponseEntity<List<PostWithContents>>mainFeedContents (Authentication authentication) {
	    UUID userId = userService.getUserId(authentication.getName());
	    List<UUID>followingUuids = followService.getUserFollowingId(userId);
	    List<Long>postIds = contentsService.getFollowingAndCurrentPostIds(followingUuids, userId);
	    
	    List<String>following = followService.getFollowingUsernames(userId);
		System.out.println(following);
		System.out.println(userId);
		System.out.println(authentication.getName());
	    
	    List<Posts> contents = contentsService.displayContents(postIds);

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
	

}
