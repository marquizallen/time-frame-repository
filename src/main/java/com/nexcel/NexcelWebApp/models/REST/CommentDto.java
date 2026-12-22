package com.nexcel.NexcelWebApp.models.REST;


import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class CommentDto {
	
	private UUID userId;
	private String comment;
	private LocalDateTime date;
	private LocalDateTime time;
	private long postId;
	
}
