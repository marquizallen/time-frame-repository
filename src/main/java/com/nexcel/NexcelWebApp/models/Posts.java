package com.nexcel.NexcelWebApp.models;

import java.sql.Date;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Period;

import lombok.Data;

@Data
public class Posts {
	private long blockId;
	private long postId;
	private String contentType;
	private int sequenceNumber;
	private String caption;
	private LocalDate date;
	private Instant time;
	private String values;
	private String username;
	
	
	public Posts (
			long blockId,
			long postId,
			String contentType,
			int sequenceNumber,
			String caption,
			String values,
			LocalDate date,
			Instant time,
			String username) {
		
		this.blockId = blockId;
		this.postId = postId;
		this.contentType = contentType;
		this.sequenceNumber = sequenceNumber;
		this.caption = caption;
		
		this.values = values;
		this.date = date;
		this.time = time;
		this.username = username;
		
	}
	
	

}
