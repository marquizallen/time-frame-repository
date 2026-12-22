package com.nexcel.NexcelWebApp.repository.RestControllers;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.nexcel.NexcelWebApp.models.REST.UserSearchDto;
import com.nexcel.NexcelWebApp.repository.Services.UserSearchService;

@RestController
@RequestMapping ("/api/users")
public class UserSearchController {
	
	private final UserSearchService service;
	
	public UserSearchController(UserSearchService service) { this.service = service; }
	
	@GetMapping("/search")
	public List<UserSearchDto> search (@RequestParam String query){
		return service.searchUsers(query.trim());
	}

}
