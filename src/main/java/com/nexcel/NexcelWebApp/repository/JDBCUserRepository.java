package com.nexcel.NexcelWebApp.repository;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Period;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
//import com.nexcel.NexcelWebApp.web.MainFeedController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Repository; 

import com.nexcel.NexcelWebApp.models.REST.UserSearchDto;
import com.nexcel.NexcelWebApp.models.REST.BlockDto;
import com.nexcel.NexcelWebApp.models.REST.DraftPostDto;
import com.nexcel.NexcelWebApp.models.REST.PostDto;


import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.models.IDNumber;
import com.nexcel.NexcelWebApp.models.Comment;
import com.nexcel.NexcelWebApp.models.Comments;
import com.nexcel.NexcelWebApp.models.ContentCreated;
import com.nexcel.NexcelWebApp.models.Image;
import com.nexcel.NexcelWebApp.models.Likes;
import com.nexcel.NexcelWebApp.models.Post;
import com.nexcel.NexcelWebApp.models.Posts;
import com.nexcel.NexcelWebApp.models.Profile;
import com.nexcel.NexcelWebApp.models.DraftPost;


@Repository
public class JDBCUserRepository implements UserRepository {
	
	private JdbcTemplate jdbcTemplate;
	private final PasswordEncoder passwordEncoder;
	
	
	public JDBCUserRepository(JdbcTemplate jdbcTemplate ,PasswordEncoder passwordEncoder) {
		this.jdbcTemplate = jdbcTemplate;
		this.passwordEncoder = passwordEncoder;
	}
	
	@Override
	public UserAccount save (UserAccount user) {
		String encodedPassword = passwordEncoder.encode(user.getPassword());
		UUID userId = UUID.randomUUID();
		
		jdbcTemplate.update(
				"insert into users(username, pass, email, user_id) values (?,?,?,?)",
				user.getUsername(),
				encodedPassword,
				user.getEmail(),
				userId
				);
		
		
			return user; 
	}
	@Override
	public UserAccount findByUser(String username){
		String sql = "SELECT * FROM users WHERE username = ?";
		
		  try {
	            return jdbcTemplate.queryForObject(sql, new Object[]{username}, (rs, rowNum) -> {
	                UserAccount user = new UserAccount();
	               
	                user.setUsername(rs.getString("username"));
	                user.setPassword(rs.getString("pass"));
	                user.setEmail(rs.getString("email"));
	                user.setId(UUID.fromString(rs.getString("user_id")));
	               
	                return user;
	            });
	        } catch (EmptyResultDataAccessException e) {
	            return null;  // user not found
	        }
	  };
	  
	  
	  public UserAccount findUserById(UUID id) {
		    String sql = "SELECT user_id, username, pass FROM users WHERE user_id = ?";

		    return jdbcTemplate.queryForObject(sql, new Object[]{id}, (rs, rowNum) -> {
		        UserAccount user = new UserAccount();
		        user.setId(UUID.fromString(rs.getString("user_id")));
		        user.setUsername(rs.getString("username"));
		        user.setPassword(rs.getString("pass"));
		        return user;
		    });
		   
	  }

	  
	public UserAccount getUserFromDatabase(String username) {
		String sql = "SELECT * FROM users WHERE username = ?";
		
		try {return jdbcTemplate.queryForObject(
				sql,
				(rs, rowNum) -> {
					UserAccount user = new UserAccount();
					user.setUsername(rs.getString("username"));
					user.setPassword(rs.getString("pass"));
					return user;
				},
				username // varargs, no need for Object[] array
			);

		} catch (EmptyResultDataAccessException e) {
			return null; // No user found
		}
	}
	
	public Profile getProfileById(UUID id) {
		String sql = "SELECT * FROM profile WHERE user_id = ?";
		
		return jdbcTemplate.queryForObject(sql, new Object[] {id},
				(rs, rowNum)-> {
					Profile profile = new Profile();
					profile.setUserId(UUID.fromString(rs.getString("user_id")));
					profile.setProfileBio(rs.getString("profile_bio"));
					return profile;
				});
		
	}
	public UserAccount migrateUserToActiveUsers(UserAccount user) {
		jdbcTemplate.update(
				"INSERT INTO active_users(currently_active) VALUES (?)",
				user.getUsername());
		
		return user;
	}
	
	public String getUsername(String username) {
		String sql = "SELECT FROM users";
		
		try {
			return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {
				UserAccount user = new UserAccount();
				user.setUsername(rs.getString("username"));
				return username;
			});
		} catch (EmptyResultDataAccessException e) {
			return null;
		}
	}
	
	public String getPassword (String password) {
		String sql = "SELECT FROM users";
		
		try {
			return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {
				UserAccount user = new UserAccount();
				user.setPassword(rs.getString("password"));
				return password;
				
			});
		} catch (EmptyResultDataAccessException e) {
			return null;
			
		}
		
	}
	public void storeNewContent(String user, String status) {
		LocalDate date = LocalDate.now();
	    LocalTime time = LocalTime.now();

	    // Format: {"(status,date,time)"}
	    String arrayValue = String.format("{\"(%s,%s,%s)\"}",
	            status,
	            date.toString(),
	            time.toString());
 
	    String sql = "INSERT INTO users (user_content) VALUES ('" + arrayValue + "'::content_created[])";
	    jdbcTemplate.execute(sql);
	}
	
	public String getStatus() {
	    String sql = "SELECT (user_content[1]).status FROM users LIMIT 1";
	    return jdbcTemplate.queryForObject(sql, String.class);
	}
	
	public List<ContentCreated> getAllStatuses() {
	    String sql = "SELECT * FROM contents_table "
	    		+ "ORDER BY date DESC, time DESC";
	    
	    return jdbcTemplate.query(
	        sql, 
	        (rs, rowNum) -> new ContentCreated(
	        		rs.getString("username"),
	        		rs.getString("content"),
	        		rs.getDate("date").toLocalDate(),
					rs.getTime("time").toLocalTime(),
					rs.getInt("content_id"),
					rs.getString("bg_Color")
	        		 
	        )
	    );
	   }
	/*
	public List<Comments>displayAllComments(){
		String sql = "SELECT * FROM comments";
		UserAccount user = new UserAccount();
		
		return jdbcTemplate.query(
				sql, 
				(rs, rowNum) -> new Comments (
						rs.getInt("content_id"),
						rs.getString("username"),
						rs.getString("comment"),
						rs.getDate("date").toLocalDate(),
						rs.getTime("time").toLocalTime()
						
						)
				);
		} */
	
	public List<String> showAllUsers() {
	    String sql = "SELECT username FROM users";
	    return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("username"));
	}
	
	  
	public List<String>retrieveEmails() {
		String sql = "SELECT email FROM users";
		return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("email"));
	}
	
	public void populateContentTable(String user, String statusPost, String bgColor) {
		LocalDate date = LocalDate.now();
		LocalTime time = LocalTime.now();
		
		int id = IDNumber.generateID();
		
		jdbcTemplate.update(
				"INSERT INTO contents_table(username, content, date, time, content_id, bg_color) VALUES (?,?,?,?,?,?)",
				user,
				statusPost,
				date,
				time,
				id,
				bgColor
				
		);
	}
	
	public void postNewComment(String username, String comment, int contentId) {
		LocalDate date = LocalDate.now();
		LocalTime time = LocalTime.now();
		
		jdbcTemplate.update("INSERT INTO comments(username, comment, date, time, content_id) VALUES (?,?,?,?,?)",
				username,
				comment,
				date,
				time,
				contentId
				
				);
		}
	
	
	public void assignIdToContent() {
	    jdbcTemplate.update(
	        "UPDATE users u "
	      + "SET content_id = c.content_id "
	      + "FROM (SELECT DISTINCT ON (username) username, content_id FROM contents_table "
	      + "ORDER BY username, date DESC, time DESC) c "
	      + "WHERE u.username = c.username;"
	    );
	}
	
	public List<ContentCreated> profileContents(UserAccount user){
		String sql = "SELECT * FROM contents_table WHERE username = ?"; 
		
		return jdbcTemplate.query(sql, new Object[] {user.getUsername()},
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
	
	
	public void createComment(UserAccount username, String comment, LocalDate date, LocalTime time) {
		
		String sql = "INSERT INTO contents_table(comments) VALUES (ROW(?,?,?,?)::comments) WHERE content_id = ?";
		jdbcTemplate.update(sql,
				username.getUsername(),
				comment,
				date,
				time);
		}
	
	public void followAccount(String user, String thisUser) {
		String sql = "INSERT into profile_table(followers) VALUES(?) WHERE username = ?";
		jdbcTemplate.update(sql,
				user);
	}
	
	public void populateUsersUUID(UUID userId) {
		String sql = "INSERT INTO users (user_id) VALUES (?)";
		
		jdbcTemplate.update(sql, 
				userId);
		
	}
	
	public UUID getUserId(UserAccount user) {
	    String sql = "SELECT user_id FROM \"users\" WHERE username = ?";

	    try {
	        return jdbcTemplate.queryForObject(sql, new Object[]{
	        		user.getUsername()}, (rs, rowNum) -> UUID.fromString(rs.getString("user_id")));
	    }
	    catch (EmptyResultDataAccessException e) {
	        System.out.println("No user found with username: " + user.getUsername());
	        return null;
	    } catch (Exception e) {
	        e.printStackTrace(); // Better debugging
	        return null;
	    }
	}
	

	public UUID retrieveUserId(String username) {
	    String sql = "SELECT user_id FROM \"users\" WHERE username = ?";

	    try {
	        return jdbcTemplate.queryForObject(sql, new Object[]
	        		{username}, (rs, rowNum) -> UUID.fromString(rs.getString("user_id")));
	    }
	    catch (EmptyResultDataAccessException e) {
	        System.out.println("No user found with username: " + username);
	        return null;
	    } catch (Exception e) {
	        e.printStackTrace(); // Better debugging
	        return null;
	    }
	}
	

	
	public String retrieveUsernameByUUID(UUID userId) {
		String sql = "SELECT username FROM users WHERE user_id = ?";
		
		try {
			return jdbcTemplate.queryForObject 
					(sql, new Object[] {userId}, 
							(rs, rowNum) -> (rs.getString("username")));
		} 
		catch (Exception e) {
			e.printStackTrace();
			return null;
		}		  
	  }
	

	 public String getUserBio(UUID userId) {
		  String query = "SELECT profile_bio FROM profile WHERE user_id = ?";
		  
		  return jdbcTemplate.queryForObject(
				  query, new Object[] {userId}, 
				  (rs,rowNum) -> (rs.getString("profile_bio")));
		  
	  }
	  
	
	
	   public String getContentCaptionById(Long postId) {
		  String query = "SELECT caption FROM postblock WHERE post_id = ?";
		  
		  return jdbcTemplate.queryForObject
				  (query, new Object[] {postId},
				  (rs, rowNum) -> (rs.getString("caption")));
		  		  
	  }
	   
	   public String getPostCaption(Long postId) {
			  String query = "SELECT title FROM posts_table WHERE contents_id = ? LIMIT 1";
			  
			  return jdbcTemplate.queryForObject(
				        query,
				        new Object[]{postId},
				        (rs, rowNum) -> (rs.getString("title"))
				    );
			  
		  }
	
	public List<Long> retrievePostIds(UUID userId) {
		String sql = "SELECT post_id FROM postblock WHERE user_id = ?";

		return jdbcTemplate.query(sql, new Object[]{userId},
				(rs, rowNum) -> rs.getLong("post_id"));
	}
	public List<Long>retrieveAllPostIds(){
		String sql = "SELECT post_id FROM postblock";
		
		return jdbcTemplate.query(sql, new Object[] {},
				(rs,rowNum) -> rs.getLong("post_id")
				);
		
	}
	
	
	public UserAccount parseUserInfo(String username){
		String sql = "SELECT * FROM users WHERE username = ?";
		
		  try {
	            return jdbcTemplate.queryForObject(sql, new Object[]{username}, (rs, rowNum) -> {
	                UserAccount user = new UserAccount();
	               
	                user.setUsername(rs.getString("username"));
	                user.setPassword(rs.getString("pass"));
	                UUID id = UUID.fromString(rs.getString("user_id"));
	                user.setId(id);
	                
	               
	                return user;
	            });
	        } catch (EmptyResultDataAccessException e) {
	            return null;  // user not found
	        }
	  };
	  

	  public List<ContentCreated> getFeedForUser(UUID userId) {
		    String sql = """
		        SELECT c.content_id, c.username, c.content, c.date, c.time, c.bg_color
		        FROM contents_table c
		        JOIN users u ON u.username = c.username
		        WHERE u.user_id = ?
		           OR EXISTS (
		               SELECT 1
		               FROM following f
		               WHERE f.follower_id = ?
		                 AND f.followed_id = u.user_id
		           )
		        ORDER BY c.date DESC, c.time DESC
		    """;

		    return jdbcTemplate.query(sql, ps -> {
		        ps.setObject(1, userId);
		        ps.setObject(2, userId);
		    }, (rs, rowNum) -> new ContentCreated(
		        rs.getString("username"),
		        rs.getString("content"),
		        rs.getDate("date").toLocalDate(),
		        rs.getTime("time").toLocalTime(),
		        rs.getInt("content_id"),
		        rs.getString("bg_color")
		    ));
		}
	  public List<UserSearchDto> searchUsername(String query) {
		    String sql = "SELECT user_id, username "
		               + "FROM users "
		               + "WHERE LOWER(username) LIKE LOWER(?) "
		               + "ORDER BY username "
		               + "LIMIT 10";

		    return jdbcTemplate.query(
		        sql,
		        new Object[] { query + "%" }, // fixed
		        (rs, rowNum) -> new UserSearchDto(
		            rs.getObject("user_id", UUID.class),
		            rs.getString("username")
		        )
		    );
		}
	  /*
	  public List<Comments> showCommentById(int contentId) {
		    String sql = "SELECT content_id, username, comment, date, time FROM comments WHERE content_id = ?";

		    return jdbcTemplate.query(
		        sql,
		        new Object[]{contentId},
		        (rs, rowNum) -> new Comments(
		            rs.getInt("content_id"),
		            rs.getString("username"),
		            rs.getString("comment"),
		            rs.getDate("date").toLocalDate(),
		            rs.getTime("time").toLocalTime()
		        )
		    );
		} */
	  public List<Comments> showCommentsByPostId(Long postId) {
		    String sql = "SELECT c.user_id, u.username, c.comment, c.date, c.time, c.post_id, c.comment_id " +
		                 "FROM comments_table c " +
		                 "JOIN users u ON c.user_id = u.user_id " +
		                 "WHERE c.post_id = ?";

		    return jdbcTemplate.query(sql, new Object[]{postId}, (rs, rowNum) -> new Comments(
		            UUID.fromString(rs.getString("user_id")),
		            rs.getString("username"),   // <-- add this
		            rs.getString("comment"),
		            rs.getTimestamp("date").toLocalDateTime(),
		            rs.getTimestamp("time").toLocalDateTime(),
		            rs.getLong("post_id"),
		            rs.getLong("comment_id")
		    ));
		}
	  
	 
	  
	  public List<DraftPost>displayDraftById(UUID userId) {
		  String sql = "SELECT * FROM draftTable WHERE user_id = ?";
		  
		  return jdbcTemplate.query(
				  sql, 
				  new Object[]{userId}, 
				  (rs, rowNum) -> new DraftPost(
						  rs.getLong("post_id"),
						  null,
						  rs.getObject("content_type"),
						  rs.getInt("sequence_number"),
						  rs.getString("caption"),
						  rs.getTimestamp("created_at").toLocalDateTime(),
						  rs.getTimestamp("happened_at").toLocalDateTime(),
						  rs.getString("values")
						 )
				);
		  
	  }
	  
	  public List<UUID>userIds(){
		  String sql = "SELECT user_id FROM drafttable";
		  
		  return jdbcTemplate.query(sql,
				  (rs, rowNum) -> UUID.fromString(rs.getString("user_id")));
		  
	  }
	  
	  public boolean hasDraftUserId(List<UUID>userIds) {
		  if(!userIds.isEmpty()) {
			  System.out.println(userIds); 
			  System.out.println("NOT EMPTY AT AWWWL.");
			  return true;
		  } 
		  else {
			  System.out.println("Empteh");
		  } return false;
		  
		  
	  }
	  
	  public List<UUID> getUsersIds(UUID userId) {

		    String sql = "SELECT user_id FROM drafttable WHERE user_id = ?";

		    return jdbcTemplate.query(sql,
		        (rs, rowNum) -> UUID.fromString(rs.getString("user_id")),
		        userId
		    );
		}
	 
	  
	  
	  
	  
	  public Post savePost(Post post) {
		 
	        String insertPostSql = "INSERT INTO posts (content, date, time, username) VALUES (?, ?, ?,?) RETURNING id";
	        LocalDate dateNow = LocalDate.now();
	        LocalTime timeNow = LocalTime.now();
	        
	        Long postId = jdbcTemplate.queryForObject(
	                insertPostSql,
	                new Object[]{post.getContent(), dateNow, timeNow, post.getUsername()},
	                Long.class
	        );
	        post.setId(postId);

	        // Insert Image if exists
	        if (post.getImage() != null) {
	            String insertImageSql = "INSERT INTO mediaPosts (username, imageurl, date, time, contentId) VALUES (?,?,?,?,?)";
	            jdbcTemplate.update(insertImageSql, 
	            		post.getUsername(), 
	            		post.getImage().getImageUrl(),
	            		dateNow,
	            		timeNow,
	            		post.getId());
	            		
	        }

	        return post;
	    }
	  
	  public Long createPost(String username) {
		  String sql = "INSERT INTO posts (username, content, bg_color) VALUES (?, NULL, NULL)"
		  		+ "RETURNING id ";
		  
		  return jdbcTemplate.queryForObject(sql, Long.class, username);
		  
	  }
	  public void addMedia(Long postId, String imageUrl) {
		  String sql = "INSERT INTO mediaposts(post_id, image_url) VALUES (?,?)";
		  
		  jdbcTemplate.update(sql, postId, imageUrl);
		  
	  }
	/*  public List<Post> showPostsById(UUID userId) {
		    String sql = """
		        SELECT p.id, p.content, p.username, p.bg_color
		        FROM posts p
		        JOIN users u ON u.username = p.username
		        WHERE u.user_id = ?
		           OR EXISTS (
		               SELECT 1
		               FROM following f
		               WHERE f.follower_id = ?
		                 AND f.followed_id = u.user_id
		           )
		        ORDER BY DESC
		    """;

		    return jdbcTemplate.query(sql, ps -> {
		        ps.setObject(1, userId);
		        ps.setObject(2, userId);
		    }, (rs, rowNum) -> new Post(
		        rs.getInt("id"),
		        rs.getString("content"),
		        rs.getDate("date").toLocalDate(),
		        rs.getTime("time").toLocalTime(),
		        rs.getString("username"),
		        rs.getString("bg_color"),
		        rs.getObject("image", Image.class);
		    ));
		}
	  
	  */
	  
	  
	  public List<String> retrieveCommentsById (List<Long>postId) {
		  String inSql = String.join(",", Collections.nCopies(postId.size(), "?"));
		  String query = "SELECT comment, date, time"
		  		+ " FROM comments_table "
		  		+ "WHERE post_id IN (" + inSql + ")";
		  
		  return jdbcTemplate.query(query, 
				  postId.toArray(), 
				  (rs, rowNum)->(rs.getString("comment")));
		  
	  }
	  public List<Long>retrievePostId(){
		  String query = "SELECT post_id FROM comments_table";
		  return jdbcTemplate.query(query, (rs,rowNum)->(rs.getLong("post_id")));
		  
	  }
	  
	  public List<Long>getAllPostID(){
		  String query = "SELECT post_id FROM postblock";
		  
		  return jdbcTemplate.query(query, (rs, rowNum)-> (rs.getLong("post_id")));
		  
		  
	  }
	  public List<UUID>getFollowingUuids(UUID currentUserId){
		  String query = "SELECT followed_id FROM following WHERE follower_id = ?";
		  return jdbcTemplate.query(query, (rs, rowNum)-> UUID.fromString(rs.getString("followed_id")),currentUserId);
		  
	  }
	  
	  
	  public List<Long> getPostIds(List<UUID> followingUuids, UUID currentUserId) {
		    List<UUID> userIds = new ArrayList<>();

		    if (followingUuids != null) {
		        userIds.addAll(followingUuids);
		    }

		    userIds.add(currentUserId);

		    String placeholders = String.join(",", Collections.nCopies(userIds.size(), "?"));

		    String query =
		    	    "SELECT DISTINCT post_id FROM postblock WHERE user_id IN (" + placeholders + ")";

		    return jdbcTemplate.query(
		        query,
		        userIds.toArray(),
		        (rs, rowNum) -> rs.getLong("post_id")
		    );
		}
	  
	  
	  
	  public List<Long> getFollowingPostIds(List<UUID> followingUuids) {
		    if (followingUuids == null || followingUuids.isEmpty()) {
		        return Collections.emptyList();
		    }

		    String placeholders = String.join(",", Collections.nCopies(followingUuids.size(), "?"));

		    String query = "SELECT post_id FROM postblock WHERE user_id IN (" + placeholders + ")";

		    return jdbcTemplate.query(
		        query,
		        followingUuids.toArray(),
		        (rs, rowNum) -> rs.getLong("post_id")
		    );
		}
	  
	  
	  public String getUsernameByUuid(UUID userId) {
		    String query = "SELECT username FROM users WHERE user_id = ?";

		    return jdbcTemplate.queryForObject(
		        query,
		        new Object[]{userId},
		        String.class
		    );
		}
	  
	  public List<Posts> displayContents(List<Long> postId) {
		    String placeholders = String.join(",", Collections.nCopies(postId.size(), "?"));

		    String sql = "SELECT p.block_id, p.post_id, p.content_type, " +
		                 "p.sequence_number, p.caption, p.values, p.date, " +
		                 "p.time, u.username " +
		                 "FROM postblock p " +
		                 "JOIN users u ON p.user_id = u.user_id " +
		                 "WHERE p.post_id IN (" + placeholders + ")";

		    return jdbcTemplate.query(sql, postId.toArray(), (rs, rowNum) -> {
		    	LocalDate date = rs.getDate("date").toLocalDate();
		    	LocalTime time = rs.getTime("time").toLocalTime();
		    	
		    	Instant currentTime = LocalDateTime
		    			.of(date, time)
		    			.toInstant(ZoneOffset.UTC);
		    	
		        return new Posts(
		                rs.getLong("block_id"),
		                rs.getLong("post_id"),
		                rs.getString("content_type"),
		                rs.getInt("sequence_number"),
		                rs.getString("caption"),
		                rs.getString("values"),
		                date,
		                currentTime,
		                rs.getString("username")
		        );
		    });
		}
	  
	  public List<Post> showAllPosts() {
		    String sql = "SELECT * FROM posts";

		    return jdbcTemplate.query(sql, (rs, rowNum) -> {
		        LocalDate date = rs.getDate("date").toLocalDate();
		        LocalTime time = rs.getTime("time").toLocalTime();

		        Instant postedAt = LocalDateTime
		                .of(date, time)
		                .toInstant(ZoneOffset.UTC);

		        return new Post(
		                rs.getInt("id"),
		                rs.getString("content"),
		                rs.getString("username"),
		                date,
		                postedAt
		        );
		    });
		}

	  
	  public List<Comment> showComments(Long postId) {
		    String sql = "SELECT c.user_id, u.username, c.comment, c.date, c.time, c.post_id, c.comment_id " +
		                 "FROM comments_table c " +
		                 "JOIN users u ON c.user_id = u.user_id " +
		                 "WHERE c.post_id = ?";

		    return jdbcTemplate.query(sql, new Object[]{postId}, (rs, rowNum) -> new Comment(
		            UUID.fromString(rs.getString("user_id")),
		            rs.getString("username"),   // <-- add this
		            rs.getString("comment"),
		            rs.getTimestamp("date").toLocalDateTime(),
		            rs.getTimestamp("time").toLocalDateTime(),
		            rs.getLong("post_id"),
		            rs.getLong("comment_id")
		    ));
		}
	  
	  public String currentUser(UUID userId) {
		  String query = "SELECT username FROM users WHERE user_id = ?";

		    return jdbcTemplate.queryForObject(
		        query,
		        new Object[]{userId},
		        String.class
		    );
	  }
	    
	
	  public List<String>showFollowers(UUID userId) {
		  String sql = "SELECT f.follower_id, u.username "
		  		+ "FROM following f "
		  		+ "JOIN users u ON f.follower_id = u.user_id "
		  		+ "WHERE f.followed_id = ?";
		  
		  return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("username"), 
				  userId);
		  
	  }
	  
	  public List<String>showFollowing(UUID userId) {
		  String sql = "SELECT f.followed_id, u.username "
		  		+ "FROM following f "
		  		+ "JOIN users u ON f.followed_id = u.user_id "
		  		+ "WHERE f.follower_id = ?";
		  
		  return jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("username"),
				  userId);
	  }
	  
	  public List<UUID>retrieveLikers(Long postId) {
		  String sql = "SELECT user_id FROM likes WHERE post_id = ?";
		  
		  return jdbcTemplate.query(
				  sql, (rs,rowNum) -> UUID.fromString(rs.getString("user_id")), 
				  postId);  
	  }
	  
	  public List<Likes>getLikers(Long postId) {
		  String query = "SELECT l.user_id, u.username, l.post_id "
		  		+ "FROM likes l "
		  		+ "JOIN users u ON l.user_id = u.user_id "
		  		+ "WHERE l.post_id = ?";
		  
		  return jdbcTemplate.query(query, new Object[] {postId}, (rs, rowNum)-> new Likes(
						  UUID.fromString(rs.getString("user_id")),
						  rs.getString("username"),
						  rs.getLong("post_id")
						  ));  
	  }
	  public List<UUID>userFollowers(UUID userId) {
		  String sql = "SELECT follower_id FROM following WHERE followed_id = ?";
		  
		  return jdbcTemplate.query(
				  sql, (rs, rowNum) -> UUID.fromString(rs.getString("follower_id")), 
				  userId);
	  }
	  public List<UUID>userFollowing(UUID userId) {
		  String sql = "SELECT followed_id FROM following WHERE follower_id = ?";
		  
		  return jdbcTemplate.query(sql, 
				  (rs, rowNum) -> UUID.fromString(rs.getString("followed_id")),
				  userId);
	  }
	  public void populateDraft(
			  long postId, 
			  UUID userId, 
			  String contentType, 
			  int sequenceNumber, 
			  String caption, 
			  LocalDateTime createdAt, 
			  LocalDateTime happenedAt,
			  String values) {
		  
		  String query = 
				  "INSERT INTO draftTable "
		  		+ "(post_id, user_id, content_type, sequence_number, caption, created_at, happened_at, values)"
		  		+ "VALUES(?,?,?,?,?,?,?,?)";
		  
		  jdbcTemplate.update(
				  query,
				  postId,
				  userId,
				  contentType,
				  sequenceNumber,
				  caption,
				  createdAt,
				  happenedAt,
				  values);
		  
	 }
	  
	  
	   public void submitToPostBlock(
			   Long blockId,
			   long postId,
			   String contentType,
			   int sequenceNumber,
			   String caption,
			   UUID userId,
			   String values, 
			   LocalDate date,
			   LocalTime time
			 
			   ) {
		  String query = 
				  "INSERT INTO postblock "
		  		+ "(block_id, post_id, content_type, sequence_number, caption, user_id, values, date, time) "
		  		+ "VALUES (?,?,?,?,?,?,?,?,?)";
		  
		  jdbcTemplate.update(
				  query,
				  blockId,
				  postId,
				  contentType,
				  sequenceNumber,
				  caption,
				  userId,
				  values,
				  date,
				  time
				  );
				
		  
	  }
	 
	   
	   public void submitComment (
			   UUID userId,
			   String comment,
			   LocalDateTime date,
			   LocalDateTime time,
			   long postId,
			   long commentId) {
		   
		   String query = "INSERT INTO comments_table (user_id, comment, date, time, post_id, comment_id) "
		   		+ "VALUES (?,?,?,?,?,?)";
		   
		   jdbcTemplate.update(query,
				   userId,
				   comment,
				   date,
				   time,
				   postId,
				   commentId);
				   
	   }
	   
	   public void likeContent (
			   UUID userId,
			   long postId) {
		   
		   String query = "INSERT INTO likes (user_id, post_id) "
		   		+ "VALUES (?,?)";
		   
		   jdbcTemplate.update(query,
			   userId,
			   postId);

	   }
	   
	   public void unlikeContent (
			   UUID userId,
			   long postId
			   ) {
		   String query = "DELETE FROM likes WHERE user_id = ? AND post_id = ?";
		   
		   jdbcTemplate.update(query, userId, postId);
		   
		   
	   }
	   
	   
	   public void submitToPostsTable (
			   long contentsId,
			   UUID userId,
			   String title,
			   LocalDateTime createdAt,
			   LocalDateTime updatedAt) {
		   
		   String query = "INSERT INTO posts_table "
		   		+ "(contents_id, user_id, title, created_at,updated_at) "
		   		+ "VALUES (?,?,?,?,?)";
		   
		   jdbcTemplate.update(
				   query,
				   contentsId,
				   userId,
				   title,
				   createdAt,
				   updatedAt);
	   }
	   
	   
	   
	   
	  public void updatePostion (Long id, int sequenceNumber) {
		  String sql = "UPDATE drafttable SET sequenceNumber = ? WHERE post_id = ?";
		  jdbcTemplate.update(sql, sequenceNumber, id);
		  
	  }
	  
	  public void populateContentType() {
		  String sql = "INSERT into postblock (content_type) VALUES (?)";
		  String contentType = "TEXT";
		  
		  jdbcTemplate.update(sql, contentType);
		  
		  
	  }
	  
	 	  
	  public void deleteDraftAfterPost(UUID userId) {
		  String sql = "DELETE FROM drafttable WHERE user_id = ?";
		  
		  jdbcTemplate.update(sql, userId);
		  
	  }
	  
	  public void followUser(
			  UUID currentUser,
			  UUID otherUser,
			  LocalDateTime followedAt) {
		  
		  String query = "INSERT INTO following "
		  		+ "(follower_id, followed_id, followed_at) "
		  		+ "VALUES (?,?,?)";
		  
		  jdbcTemplate.update(query, currentUser, otherUser, followedAt);
		   
		  
	  }
	  
	  public void unfollowUser(
			  UUID currentUser,
			  UUID otherUser
			  ) {
		  
		  String query = "DELETE FROM following "
		  		+ "WHERE follower_id = ? "
		  		+ "AND followed_id = ?";
		  
		  jdbcTemplate.update(query, currentUser, otherUser);
		  
		  
	  }
	  
	  public void updatePassword(String password) {
		  String query = "UPDATE users "
		  		+ "SET pass = ? "
		  		+ "WHERE username = 'deontayWilder1'";
		  		
		  		jdbcTemplate.update(query, password);
		  
		  
	  }
	  public void deleteDraftByUser(UUID currentUser) {
		  String query = "DELETE FROM drafttable WHERE user_id = ?";
		  jdbcTemplate.update(query, currentUser);
		  
	  }
	  public void deleteDraftItem(long postId) {
		  String query = "DELETE FROM drafttable WHERE post_id = ?";
		  jdbcTemplate.update(query, postId);
		  
	  }
	  public void deletePost(long postId) {
		  String query = "DELETE FROM posts_table WHERE contents_id = ?";
		  jdbcTemplate.update(query, postId);
	  }
	  public void deletePostsFromPostblock(long postId) {
		  String query = "DELETE FROM postblock WHERE post_id = ?";
		  jdbcTemplate.update(query, postId);
	  }
	  
	  public void deletePostsFromComments(long postId) {
		  String query = "DELETE FROM comments_table WHERE post_id = ?";
		  jdbcTemplate.update(query, postId);
	  }
	  
	  public void deleteFromLikes(long postId) {
		  String query = "DELETE FROM likes WHERE post_id = ?";
		  jdbcTemplate.update(query,postId);
	  }
	  
	  public void deleteComment(String comment) {
		  String query = "DELETE FROM comments_table WHERE comment = ?";
		  jdbcTemplate.update(query, comment);
		  
	  }
	  public void deleteCommentById(long commentId) {
		  String query = "DELETE FROM comments_table WHERE comment_id = ?";
		  jdbcTemplate.update(query, commentId);	  
	  }
	  
	  public void insertIntoProfilePicture(UUID userId, String photoUrl) {
		  String query = "INSERT INTO profile_photo (user_id, photo_url) VALUES (?,?)";
		  jdbcTemplate.update(query, userId, photoUrl);
		  
	  }
	  
	  public void updateProfilePicture(UUID userId, String newPhotoUrl) {
		  String query = "UPDATE profile_photo "
		  		+ "SET photo_url = ? "
		  		+ "WHERE user_id = ?";
		  
		  jdbcTemplate.update(query, newPhotoUrl, userId);
		  
	  }
	  public List<UUID>getUserIdsFromProfilePicture(){
		  String query = "SELECT user_id FROM profile_photo";
		  return jdbcTemplate.query(query,(rs,rowNum)-> UUID.fromString(rs.getString("user_id")));
		  
	  }
	  
	  
	  
	  public List<String> profilePictureList() {
		  String query = "SELECT photo_url FROM profile_photo";
		  return jdbcTemplate.query(query, (rs, rowNum)->(rs.getString("profile_photo")));
		  
		  
	  }
	  
	  public String getProfilePictureById(UUID userId) {
		    try {
		        return jdbcTemplate.queryForObject(
		            "SELECT photo_url FROM profile_photo WHERE user_id = ?",
		            String.class,
		            userId
		        );
		    } catch (EmptyResultDataAccessException e) {
		        return null;
		    }
		}
	  
	 
	  
	  public void deleteProfilePicture(UUID userId) {
		  String query = "DELETE FROM profile_photo WHERE user_id = ?";
		  jdbcTemplate.update(query, userId);
		  
	  }
	  
	 
	  
	  
	  /*
	  
	  public List<PostDto> getAllPosts() {
		    String sql = """
		        SELECT p.post_id, p.title, p.created_at as post_created_at,
		               b.block_id, b.content_type, b.sequence_number, b.caption,
		               b.content, b.media_url, b.happened_at
		        FROM posts p
		        LEFT JOIN blocks b ON p.post_id = b.post_id
		        ORDER BY p.created_at DESC, b.sequence_number ASC
		    """;

		    return jdbcTemplate.query(sql, rs -> {
		        Map<String, PostDto> postMap = new LinkedHashMap<>();
		        while (rs.next()) {
		            String postId = rs.getString("post_id");
		            PostDto post = postMap.computeIfAbsent(postId, id -> {
		                PostDto newPost = new PostDto();
		                newPost.setPostId(id);
		                newPost.setTitle(rs.getString("title"));
		                newPost.setCreatedAt(rs.getTimestamp("post_created_at").toInstant().toString());
		                newPost.setBlocks(new ArrayList<>());
		                return newPost;
		            });

		            String blockId = rs.getString("block_id");
		            if (blockId != null) {
		                BlockDto block = new BlockDto();
		                block.setBlockId(blockId);
		                block.setContentType(rs.getString("content_type"));
		                block.setSequenceNumber(rs.getInt("sequence_number"));
		                block.setCaption(rs.getString("caption"));
		                block.setContent(rs.getString("content"));
		                block.setMediaUrl(rs.getString("media_url"));
		                block.setHappenedAt(rs.getTimestamp("happened_at") != null ?
		                    rs.getTimestamp("happened_at").toInstant().toString() : null);

		                post.getBlocks().add(block);
		            }
		        }
		        return new ArrayList<>(postMap.values());
		    });
		}
		*/
	  
	  



		
}
	




