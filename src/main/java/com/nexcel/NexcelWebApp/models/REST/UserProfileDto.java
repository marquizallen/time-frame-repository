package com.nexcel.NexcelWebApp.models.REST;

import com.nexcel.NexcelWebApp.models.Posts;

import java.util.List;
import java.util.UUID;

import lombok.Data;

@Data
public class UserProfileDto {
	public String username;
	public String profileBio;
	public UUID userId;
	public int followers;
	public int following;
	public boolean isFollowing;
	public List<Posts>posts;
}
