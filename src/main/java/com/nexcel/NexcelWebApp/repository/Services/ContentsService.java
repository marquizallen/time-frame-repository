package com.nexcel.NexcelWebApp.repository.Services;

import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.web.api.Likes.LikesService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;


import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;

import com.nexcel.NexcelWebApp.models.ContentCreated;
import com.nexcel.NexcelWebApp.models.Post;
import com.nexcel.NexcelWebApp.models.Posts;


@RequiredArgsConstructor
@Service
public class ContentsService {
	
	private final JdbcTemplate jdbcTemplate;
	private final JDBCUserRepository repo;
	
	
	public UUID getUserId(Authentication authentication) {
		return repo.retrieveUserId(authentication.getName());
	}
	
	public List<Long>getFollowingAndCurrentPostIds(List<UUID>followingUuids, UUID userId){
		return repo.getPostIds(followingUuids, userId);
		
	}
	
	
	
	public List<ContentCreated>getFeed(UUID currentUserId){
		
		String sql = "SELECT c.content_id, c.username, c.content, c.date, c.time "
				+ "FROM contents_table c "
				+ "JOIN users u ON u.username = c.username "
				+ "WHERE u.user_id = ? "
				+ "OR EXISTS ("
				+ "SELECT 1 FROM following f"
				+ "WHERE f.follower_id = ?"
				+ "AND f.followed_id = u.user_id) "
				+ "ORDER BY c.date DESC, c.time DESC;";
		
	    return jdbcTemplate.query(
	            sql,
	            ps -> {
	                ps.setObject(1, currentUserId);
	                ps.setObject(2, currentUserId);
	            },
	            (rs, rowNum) -> new ContentCreated(
	      
	                rs.getString("username"),
	                rs.getString("content"),
	                rs.getDate("date").toLocalDate(),
	                rs.getTime("time").toLocalTime(),
	                rs.getInt("content_id"),
	                rs.getString("bg_color")
	                
	            )
	        
	    	);   
	}
	
	public List<Posts>displayContents(List<Long>postIds) {
		return repo.displayContents(postIds);
	}

	
	
	public ResponseEntity<List<Post>> showMainFeed() {
		List<Post>feed = repo.showAllPosts();
		
		if(feed.isEmpty()) {
			throw new NullPointerException("No users found.");
			
		} else {
			System.out.println("POST SERVICE: CHECK!");
			return ResponseEntity.ok(feed);
		}
		
	}

}
