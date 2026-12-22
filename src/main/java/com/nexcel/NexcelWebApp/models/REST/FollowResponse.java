package com.nexcel.NexcelWebApp.models.REST;

import java.util.List;
import java.util.UUID;

import lombok.Data;

@Data
public class FollowResponse {
	private List<UUID>following;
	private boolean followedByCurrentUser;
	
}
