package com.nexcel.NexcelWebApp.web.api;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.nexcel.NexcelWebApp.models.REST.BlockDto;
import com.nexcel.NexcelWebApp.models.REST.BlockListDto;
import com.nexcel.NexcelWebApp.models.REST.DraftPostDto;
import com.nexcel.NexcelWebApp.models.REST.StatusRequest;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

import ch.qos.logback.core.util.Duration;

import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.models.IDNumber;


import java.util.concurrent.Semaphore;
import java.util.List;
import java.util.UUID;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Period;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/api/postContent")
@RequiredArgsConstructor
public class PostContents {
	
	private final JDBCUserRepository repo;
	
	@PostMapping("/all")
	public ResponseEntity<Void> postAllContent(@RequestBody BlockListDto blockListDto) {
	    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
	    String username = authentication.getName();
	    UUID userId = repo.retrieveUserId(username);
	    Long postId = (long) IDNumber.generateID();
	    
	    List<UUID>allUserIds = repo.userIds();
	    LocalDate currentDate = LocalDate.now();
	    
	    
	    
	    
	    

	  
	    
	    for (BlockDto blockDto : blockListDto.getDrafts()) {
	        Long mainContentId = (long) IDNumber.generateID(); 
	        
	        
	    repo.submitToPostBlock(
	            mainContentId,
	            postId,
	            blockDto.getContentType(),
	            blockDto.getSequenceNumber(),
	            blockDto.getCaption(),
	            userId,
	            blockDto.getValues(),
	            LocalDate.now(),
	            LocalTime.now()
	           
	           
	   
	         
	        );
	       }
	    
	    if(repo.hasDraftUserId(allUserIds)) {
	    	repo.deleteDraftAfterPost(userId);
	    }
	    
	    String title = blockListDto.getDrafts().get(0).getCaption();
	   
 
	    repo.submitToPostsTable(
	    		postId, 
	        	userId,
	        	title,
	       		LocalDateTime.now(), 
	       		LocalDateTime.now());
	    
	    
	    return ResponseEntity.ok().build();
	    
	    
	}
	
	
}