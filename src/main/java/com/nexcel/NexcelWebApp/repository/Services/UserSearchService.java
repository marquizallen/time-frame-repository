package com.nexcel.NexcelWebApp.repository.Services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.models.REST.UserSearchDto;

@Service
public class UserSearchService {
	
	private final JDBCUserRepository repo;
	
	public UserSearchService(JDBCUserRepository repo) { this.repo = repo; }
	
	public List<UserSearchDto>searchUsers (String query){
		if (query == null || query.length() < 2) {
			return List.of();
		}
		return repo.searchUsername(query);
	}
	
	

}
