package com.nexcel.NexcelWebApp.models.REST;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import lombok.Data;

@Data
public class PostDto {
	private UUID postId;
	private String title;
	private List<BlockDto>blocks;
	private LocalDateTime createdAt;
	
	public PostDto (
			UUID postId,
			String title,
			List<BlockDto> blocks,
			LocalDateTime createdAt
			
		) {
		this.postId = postId;
		this.title = title;
		this.blocks = blocks;
		this.createdAt = createdAt;
		
		
	}
	
	
	
}
