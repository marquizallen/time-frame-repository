package com.nexcel.NexcelWebApp.repository.Services;

import org.springframework.stereotype.Service;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

@Service
public class PostRestService {
	
	private final JDBCUserRepository repo;
	
	public PostRestService(JDBCUserRepository repo) {
		
		this.repo = repo;
	}
	
	public void createImagePost(String username, String imageUrl) {
	    Long postId = repo.createPost(username);
	    repo.addMedia(postId, imageUrl);
	}

	
}
