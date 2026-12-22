package com.nexcel.NexcelWebApp.web.api;

import java.util.Map;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
@RestController
@RequestMapping("/api")
public class UserApiController {

	 private final JDBCUserRepository repo;

	    public UserApiController(JDBCUserRepository repo) {
	        this.repo = repo;
	    }

	    @GetMapping("/user")
	    public ResponseEntity<Map<String, String>> getCurrentUser(Authentication auth) {
	    	
	    	UUID userId = repo.retrieveUserId(auth.getName());
	    	
	    	String currentUser = repo.currentUser(userId);
	    	
	    	
	        return ResponseEntity.ok(Map.of(
	            "username", currentUser // or fetch full user from repo if needed
	        ));
	    }
	}

	

