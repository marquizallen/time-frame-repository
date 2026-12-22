package com.nexcel.NexcelWebApp.web.api.OtherProfile;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.Profile;
import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

@Service
public class OtherProfileService {
	private final JDBCUserRepository repo;
	
	public OtherProfileService(JDBCUserRepository repo) {
		this.repo = repo;
	}
	
	public String getProfilePictureById(UUID userId) {
		String profilePicture = repo.getProfilePictureById(userId);
		return profilePicture;
		
	}
	public List<String>retrieveProfilePictures() {
		return repo.profilePictureList();
		
		
	}
	public UserAccount findUserByUsername(String username) {
		return repo.findByUser(username);
	}
	
	public Profile findOtherProfileById(UUID userId) {
		return repo.getProfileById(userId);
	}
	


}
