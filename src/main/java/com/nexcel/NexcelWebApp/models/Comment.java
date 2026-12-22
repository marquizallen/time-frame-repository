package com.nexcel.NexcelWebApp.models;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class Comment {
	private UUID userId;
	private String username;
	private String comment;
	private LocalDateTime date;
	private LocalDateTime time;
	private long postId;
	private long commentId;
	
	public Comment(
			UUID userId,
			String username,
			String comment,
			LocalDateTime date,
			LocalDateTime time,
			long postId,
			long commentId) {
		
		
		this.userId = userId;
		this.username = username;
		this.comment = comment;
		this.date = date;
		this.time = time;
		this.postId = postId;
		this.commentId = commentId;
		
	}



}
