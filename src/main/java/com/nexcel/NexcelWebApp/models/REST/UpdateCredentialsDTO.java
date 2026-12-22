package com.nexcel.NexcelWebApp.models.REST;

import java.util.UUID;

import lombok.Data;

@Data
public class UpdateCredentialsDTO {
	private UUID id;
	private String newUsername;
	private String confirmUsername;
	private String newEmail;
	private String confirmEmail;
	private String newPassword;
	private String confirmPassword;

}
