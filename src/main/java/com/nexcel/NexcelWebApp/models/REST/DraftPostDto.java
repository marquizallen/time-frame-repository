package com.nexcel.NexcelWebApp.models.REST;

import lombok.Data;
import java.util.UUID;
import java.time.LocalDateTime;

@Data
public class DraftPostDto {
	private long postId;
	private UUID userId;
	private Object contentType;
	private int sequenceNumber;
	private String caption;
	private LocalDateTime createdAt;
	private LocalDateTime happenedAt;
	private String values;
	
}
