package com.nexcel.NexcelWebApp.models;

import lombok.Data;

@Data
public class Image {
	private long id;
	private long postId;
	private String imageUrl;

	public Image(long id, long postId, String imageUrl) {
		this.id = id;
		this.postId = postId;
		this.imageUrl = imageUrl;
	}
	
}
