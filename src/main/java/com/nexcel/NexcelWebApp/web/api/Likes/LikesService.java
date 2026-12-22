package com.nexcel.NexcelWebApp.web.api.Likes;

import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.Likes;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

@Service
public class LikesService {
	
	/* Headers and Constructors */
	private final JDBCUserRepository repo;
	
	public LikesService(JDBCUserRepository repo) {this.repo = repo;}
	
	//---------------------------//
	//---------------------------//
	/* FUNCTIONS BEGIN HERE  */
	public UUID retrieveUserId(String username) {
		return repo.retrieveUserId(username);
		
	}
	public List<UUID>retrieveLikersById(long postId){
		System.out.println(postId);
		
		return repo.retrieveLikers(postId);
	}
	public List<Likes>getLikersById(long postId){
		return repo.getLikers(postId);
		
	}
	public boolean doesLikerExist (UUID userId, long postId) {	
		List<UUID>retrieveLikers = repo.retrieveLikers(postId);
		if(retrieveLikers.contains(userId)) {
			System.out.println("User Exists!");
			System.out.println(userId);
			System.out.println(postId);
			
			return true;
			
			} 
		else {
			System.out.println("User does not exists");
			return false;
		}
		
	}
	
	public void likeContent(UUID userId, long postId) {
		repo.likeContent(userId, postId);
	}
	
	public void unlikeContent(UUID userId, long postId) {
		repo.unlikeContent(userId, postId);
	}	

}
