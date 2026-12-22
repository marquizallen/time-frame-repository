package com.nexcel.NexcelWebApp.models;

import java.time.LocalDate;
import java.time.LocalTime;


public class UserInteraction {
	private UserAccount username;
	private String comment;
	private LocalDate date;
	private LocalTime time;
	
	public UserInteraction (UserAccount username, String comment, LocalDate date, LocalTime time) {
		this.username = username;
		this.comment = comment;
		this.date = date;
		this.time = time;
	}


}
