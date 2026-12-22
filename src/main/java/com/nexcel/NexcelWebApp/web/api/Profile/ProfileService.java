package com.nexcel.NexcelWebApp.web.api.Profile;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.Profile;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

import lombok.RequiredArgsConstructor;


@Service
public class ProfileService {

	@Autowired
	private final JDBCUserRepository repo;
	
	public ProfileService(JDBCUserRepository repo) {
		this.repo = repo;
	}
	
	/*
	 * ----------------------
	 * FUNCTIONS BEGIN HERE
	 * 
	 * ----------------------
	 * */
	
	public String getUserBio(UUID userId) {
		return repo.getUserBio(userId);
	};
	public List<UUID>retrieveAllUserIds(){
		return repo.getUserIdsFromProfilePicture();	
	}
	public Profile getProfileById(UUID userId) {
		return repo.getProfileById(userId);
		
	}
	
	
	
	/*
	 * DELETE FUNCTIONS.
	 *  
	 *  */
	
	public void deletePost(long postId) {
		repo.deletePost(postId);
	}
	public void deletePostsFromPostblock(long postId) {
		repo.deletePostsFromPostblock(postId);
	}
	public void deletePostsFromComments(long postId) {
		repo.deletePostsFromComments(postId);
	}
	public void deletePostsFromLikes(long postId) {
		repo.deleteFromLikes(postId);
	}
	
	/*
	 * 
	 * PROFILE PICTURE UPLOAD FUNCTINS
	 * 
	 * */
	
	public void uploadPhoto(UUID userID, String photoUrl) {
		repo.insertIntoProfilePicture(userID, photoUrl);
	}
	public void updatePhoto(UUID userId, String photoUrl) {
		repo.updateProfilePicture(userId, photoUrl);
	}
	
	public void deleteProfilePhoto(UUID userId) {
		repo.deleteProfilePicture(userId);
	}
	
	public String displayProfilePhoto(UUID userId) {
		return repo.getProfilePictureById(userId);
	}
	
	
}
