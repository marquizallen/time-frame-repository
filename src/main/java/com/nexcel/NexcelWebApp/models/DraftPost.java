package com.nexcel.NexcelWebApp.models;

import lombok.Data;
import java.util.UUID;
import java.time.LocalDateTime;


@Data
public class DraftPost {
	
	private long postId;
	private UUID userId;
	private Object contentType;
	private int sequenceNumber;
	private String caption;
	private LocalDateTime createdAt;
	private LocalDateTime happenedAt;
	private String values;
	
	public DraftPost(
			long postId,
			UUID userId,
			Object contentType,
			int sequenceNumber,
			String caption,
			LocalDateTime createdAt,
			LocalDateTime happenedAt,
			String values) {
		
		this.postId = postId;
		this.userId = userId;
		this.contentType = contentType;
		this.sequenceNumber = sequenceNumber;
		this.caption = caption;
		this.createdAt = createdAt;
		this.happenedAt = happenedAt;
		this.values = values;
	}

}
