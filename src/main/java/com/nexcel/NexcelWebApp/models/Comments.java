package com.nexcel.NexcelWebApp.models;

import java.util.UUID;
import java.time.LocalDateTime;


import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
public class Comments {
	private UUID userId;
	private String username;
	private String comment;
	private LocalDateTime date;
	private LocalDateTime time;
	private long postId;
	private long commentId;
	
	public Comments(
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