package com.nexcel.NexcelWebApp.web.api.Follows;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.Likes;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.repository.UserRepository;
import com.nexcel.NexcelWebApp.models.UserAccount;

@Service
public class FollowingService {
	
	@Autowired
	private UserRepository userRepository;

	private final JDBCUserRepository repo;
	
	public FollowingService(JDBCUserRepository repo) {
		this.repo = repo;
	}
	
	/* 
	 * ---------------------------------|
	 * FUNCTIONS BEGIN HERE ------------|
	 * ---------------------------------|
	 * */
	
	public UUID retrieveUserId(String username) {
		return repo.retrieveUserId(username);
		
	}
	public boolean isFollowing(UUID currentUser ,UUID otherUser) {
		List<UUID>listOfFollowing = repo.userFollowing(currentUser);
		if(listOfFollowing.contains(otherUser)) {
			System.out.println("User is followed!");
			System.out.println("Other user: " + otherUser);
			System.out.println("Current user: " + currentUser);
			return true;
		} else {
			System.out.println("User is not followed");
			return false;
		}
		
	}	
	
	public void followUser(UUID currentUser, UUID otherUser, LocalDateTime followedAt) {
		repo.followUser(currentUser, otherUser, followedAt);
		
	}
	public void unfollowUser(UUID currentUser, UUID otherUser) {
		repo.unfollowUser(currentUser, otherUser);
	}
	
	public UUID otherUserId(String username) {
		return repo.retrieveUserId(username);		
			
	}
	public List<UUID>getUserFollowersId(UUID userId) {
		return repo.userFollowers(userId);
	}
	
	public List<UUID>getUserFollowingId(UUID userId){
		return repo.userFollowing(userId);
	}
	public List<Long>getFollowingPostIds(List<UUID>followingIds) {
		return repo.getFollowingPostIds(followingIds);
			
	}
	
	public List<String>getFollowersUsernames(UUID userId){
		return repo.showFollowers(userId);
	}
	public List<String>getFollowingUsernames(UUID userId){
		return repo.showFollowing(userId);
	}
	public List<String>retrieveFollowing(String username){
		return repo.showFollowing(UUID.fromString(username));
	}
}
