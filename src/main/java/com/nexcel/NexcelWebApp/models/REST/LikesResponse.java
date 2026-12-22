package com.nexcel.NexcelWebApp.models.REST;

import lombok.Data;

import java.util.List;

import com.nexcel.NexcelWebApp.models.Likes;

@Data
public class LikesResponse {
	
	private List<Likes>likers;
	private boolean likedByCurrentUser;
	
	

}
