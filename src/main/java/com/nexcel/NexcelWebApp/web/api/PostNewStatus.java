package com.nexcel.NexcelWebApp.web.api;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.nexcel.NexcelWebApp.models.REST.StatusRequest;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/status")
@RequiredArgsConstructor
public class PostNewStatus {
	
	private final JDBCUserRepository repo;
	
	@PostMapping
	public ResponseEntity<Void>postStatus(@RequestBody StatusRequest request ){
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String user = authentication.getName();
		String statusText = request.getStatusText();
		String bgColor = request.getBgColor();

		if (statusText == null || statusText.trim().isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		
		repo.populateContentTable(user, statusText, bgColor);
		
		return ResponseEntity.ok().build();
		
		
	}
	
	
	
	

}
