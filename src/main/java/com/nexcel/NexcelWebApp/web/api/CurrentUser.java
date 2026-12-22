package com.nexcel.NexcelWebApp.web.api;

import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;


@RequestMapping("/api")
@RestController
public class CurrentUser {
	
	@GetMapping("/me")   
	public Map<String, String> getUser(Authentication authentication) {
	      return Map.of("userId", authentication.getName());
	    }
	    
}
		



