package com.nexcel.NexcelWebApp.models;

import lombok.Data;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class Post {
	private long id;
	private String content;
	private LocalDate date;
	private Instant time;
	private String username;
	private String bg_color;
	private Image image;
	
	public Post (long id, String content, String username, LocalDate date, Instant time) {
		this.id = id;
		this.content = content;
		this.username = username;
		this.date = date;
		this.time = time;
		
	}
	
	

}
