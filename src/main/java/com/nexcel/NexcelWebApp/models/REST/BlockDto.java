package com.nexcel.NexcelWebApp.models.REST;

import java.time.Duration;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class BlockDto {
	private int blockId;
	private long post_id;
	private String contentType;
	private int sequenceNumber;
	private String caption;
	private LocalDateTime createdAt;
	private String happenedAt;
	private String values;
	private Duration duration;

}
