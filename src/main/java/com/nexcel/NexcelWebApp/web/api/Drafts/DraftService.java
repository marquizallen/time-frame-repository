package com.nexcel.NexcelWebApp.web.api.Drafts;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.DraftPost;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

@Service
public class DraftService {
	
	private final JDBCUserRepository repo;
	
	public DraftService (JDBCUserRepository repo) {this.repo = repo;}
	
	/*
	 * ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
	 * 
	 * FUNCTIONS AND METHODS BEGIN HERE
	 * 
	 * ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
	 * */
	
	
	public boolean doesUserIdExist(List<UUID>usersIds) {
		if(repo.hasDraftUserId(usersIds) == true) {
			return true;
		} else {
			return false;
		}
	}
	
	public void updateOrder(List<Long>postId) {
		for (int i = 0; i < postId.size(); i++) {
			repo.updatePostion(postId.get(i), i);	
		}		
		
	}
	public List<DraftPost>displayDraftById(UUID userId) {
		return repo.displayDraftById(userId);
		
	}
	
	
	public void cancelDraftByUserId(UUID userId) {
		repo.deleteDraftByUser(userId);	
	}
	
	public void deleteItem(long postId) {
		repo.deleteDraftItem(postId);
	}
	
	public List<UUID>getUsersIds(UUID userId) {
		return repo.getUsersIds(userId);
		
	}
	
	public void addItemToDraft(
			int idNumber,
			UUID userId,
			String contentType,
			int sequenceNumber,
			String caption,
			LocalDateTime createdAt,
			LocalDateTime happenedAt,
			String values) {
		
		repo.populateDraft(
				idNumber,userId, contentType, sequenceNumber, caption, createdAt,happenedAt,values);
		
	}
}
