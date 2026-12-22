package com.nexcel.NexcelWebApp.models;

import java.util.UUID;
import lombok.Data;

@Data
public class Likes {
	private UUID userId;
	private String username;
	private long postId;
	
	public Likes (
			UUID userId,
			String username,
			long postId
			) {
		this.userId = userId;
		this.username = username;
		this.postId = postId;
		
		
	}
	
	
	
}
