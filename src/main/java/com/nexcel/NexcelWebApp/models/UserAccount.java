package com.nexcel.NexcelWebApp.models;

import lombok.Data;
import java.util.UUID;

@Data
public class UserAccount {
	
	private String username;
	private String password;
	private String email;
	private UUID id;
	private ContentCreated contentCreated;
	private String profileBio;
	
}
