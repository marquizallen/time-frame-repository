package com.nexcel.NexcelWebApp.models;

import java.util.UUID;

import lombok.Data;

@Data
public class Profile {
	private UUID userId;
	private String profileBio;
	private String photoUrl;
}
