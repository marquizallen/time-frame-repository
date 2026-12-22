package com.nexcel.NexcelWebApp.web.api.Comments;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.Comments;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;


@Service
public class RestCommentsService {
	private final JDBCUserRepository repo;
	
	public RestCommentsService(JDBCUserRepository repo) { 
		this.repo = repo; 
		}
	
	
	public List<Comments>getCommentsByPostId(Long postId) {
		return repo.showCommentsByPostId(postId);
	}
	
	public void deleteComment(long commentId) {
		repo.deleteCommentById(commentId);
	}
	
	public void submitComment(
			UUID userId, 
			String comment, 
			LocalDateTime dateNow, 
			LocalDateTime timeNow, 
			long postId,
			long commentId) {
		
		repo.submitComment (
				userId, comment, dateNow, timeNow, postId, commentId
			);		
	}
}
