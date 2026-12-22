package com.nexcel.NexcelWebApp.web.api.Drafts;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.nexcel.NexcelWebApp.models.REST.DraftPostDto;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.models.IDNumber;

import java.util.UUID;
import java.time.LocalDateTime;


import lombok.RequiredArgsConstructor;

@RestController	
@RequestMapping("/api/draft")
@RequiredArgsConstructor
public class SaveDraft {
	
	private static int num = 0;
	private final JDBCUserRepository repo;
	private final DraftService draftService;
	
	@PostMapping
	public ResponseEntity<Void>saveDraft(@RequestBody DraftPostDto draftPostDto) {
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String userName = authentication.getName();
		UUID userId = repo.retrieveUserId(userName);
		
		String contentType = draftPostDto.getContentType().toString();
		String caption = draftPostDto.getCaption();
		String values = draftPostDto.getValues();
		
		
		
		int sequenceNumber = (++num);
		
		draftService.addItemToDraft(
				IDNumber.generateID(),
				userId,
				contentType,
				sequenceNumber,
				caption,
				LocalDateTime.now(),
				LocalDateTime.now(),
				values
				);

		
		return ResponseEntity.ok().build();
		
	}
}
