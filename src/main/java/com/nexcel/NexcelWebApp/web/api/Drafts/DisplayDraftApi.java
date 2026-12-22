package com.nexcel.NexcelWebApp.web.api.Drafts;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import java.util.List;
import java.util.UUID;

import com.nexcel.NexcelWebApp.models.DraftPost;
import com.nexcel.NexcelWebApp.models.REST.DraftPostDto;
import com.nexcel.NexcelWebApp.repository.Services.UserService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/showDrafts")
public class DisplayDraftApi {
	
	
	private final DraftService draftService;
	private final UserService userService;
	

	
	@GetMapping
	public ResponseEntity<List<DraftPost>>displayDraft(Authentication authentication){
		String userName = authentication.getName();
		UUID userId = userService.getUserId(userName);
		
		List<UUID>userIds = draftService.getUsersIds(userId);
		draftService.doesUserIdExist(userIds); 
		List<DraftPost>drafts = draftService.displayDraftById(userId);
		
		return ResponseEntity.ok(drafts);
		
	}
	
	
	@DeleteMapping("/cancel")
	public ResponseEntity<Void>cancelDraft(Authentication authentication){
		String userName = authentication.getName();
		UUID userId = userService.getUserId(userName);
		draftService.cancelDraftByUserId(userId);
		
		return ResponseEntity.ok().build();
		
	}
	@DeleteMapping("/deleteItem")
	public ResponseEntity<Void>deleteItem(@RequestBody DraftPostDto draftPost) {
		draftService.deleteItem(draftPost.getPostId());
		return ResponseEntity.ok().build();
		
	} 

	
}
