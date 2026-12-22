package com.nexcel.NexcelWebApp.models.REST;

import lombok.Data;
import java.util.UUID;
import java.util.List;

import com.nexcel.NexcelWebApp.models.Posts;

@Data
public class PostWithContents {
	private Long postId;
	private UUID userId;
	private List <Posts> contents;
	
	public PostWithContents (
			Long postId,
			UUID userId,
			List<Posts>contents
			) {
		
		this.postId = postId;
		this.userId = userId;
		this.contents = contents;
	}

}
