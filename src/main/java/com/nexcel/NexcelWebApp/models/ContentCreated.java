package com.nexcel.NexcelWebApp.models;

import java.time.LocalTime;
import java.time.LocalDate;

import lombok.Data;

@Data
public class ContentCreated {
	private String statusText;
	private String username;
	private LocalDate date;
	private LocalTime time;
	private int idNumber;
	private String bgColor;
	
	public ContentCreated(String username , String statusText, LocalDate date, LocalTime time, int idNumber, String bgColor) {
		this.statusText = statusText;
		this.username = username;
		this.date = date;
		this.time = time;
		this.idNumber = idNumber;
		this.bgColor = bgColor;
	}

}
