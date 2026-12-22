package com.nexcel.NexcelWebApp.web.api.Drafts;

import java.io.IOException;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.nexcel.NexcelWebApp.models.IDNumber;

import com.nexcel.NexcelWebApp.repository.Services.UserService;


import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/mediaDraft")

public class SaveMediaDraft {
	
	private static int num = 0;
	private final Cloudinary cloudinary;
	private final UserService userService;
	private final DraftService draftService;
	
	public SaveMediaDraft(Cloudinary cloudinary, UserService userService, DraftService draftService) {
		this.cloudinary = cloudinary;
		this.userService = userService;
		this.draftService = draftService;

	}
	
	 @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	    public ResponseEntity<?> uploadImage(
	    		@RequestParam ("content_type") String contentType,
	            @RequestParam("image") MultipartFile file
	    ) throws IOException {
		 
			Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
			String userName = authentication.getName();
			UUID userId = userService.getUserId(userName);
			String caption = "Image file";
			
			
	        // 1️⃣ Upload to Cloudinary
	        Map uploadResult = cloudinary.uploader().upload(
	                file.getBytes(),
	                ObjectUtils.emptyMap()
	        );

	        String imageUrl = uploadResult.get("secure_url").toString();
	        
	       
	        int sequenceNumber = (++num);
	        int postId = IDNumber.generateID();
	        
	       draftService.addItemToDraft(
	        		postId,
	        		userId, 
	        		contentType, 
	        		sequenceNumber, 
	        		caption,
	        		LocalDateTime.now(),
	        		LocalDateTime.now(),
	        		imageUrl
	        		);
	        
	        System.out.println(imageUrl);
	        
	   
	        return ResponseEntity.ok(Map.of(
	        		"postId", postId,
	        		"imageUrl", imageUrl));
	 
	        }
	
}
	
	
