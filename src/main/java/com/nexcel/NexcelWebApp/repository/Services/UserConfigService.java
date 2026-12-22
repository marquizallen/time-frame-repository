package com.nexcel.NexcelWebApp.repository.Services;

import java.util.UUID;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.UserAccount;

@Service
public class UserConfigService {
	
	private final JdbcTemplate jdbcTemplate;
	
	
	public UserConfigService(JdbcTemplate jdbcTemplate) { this.jdbcTemplate = jdbcTemplate; }
	
	public String displayBio(String userBio) {
		String sql = "SELECT profile_bio FROM user_config WHERE user_id = ?"; 
		
		return jdbcTemplate.queryForObject(sql, (rs,rowNum) -> {
			UserAccount user = new UserAccount();
			user.setProfileBio(rs.getString("profile_bio"));
			
			return userBio;
			});
		}
	
	public void updateUserBio(UUID userId, String userBio) {
		String sql = "UPDATE user_config "
				+ "SET profile_bio = ? "
				+ "WHERE user_id = ? ";
		
		jdbcTemplate.update(sql, userBio, userId);
		
	}
	
	public String getProfileBio(UUID userId) {
	    String sql = "SELECT profile_bio FROM user_config WHERE user_id = ?";

	    return jdbcTemplate.queryForObject(
	    		sql, new Object[]{userId}, (rs, rowNum) -> rs.getString("profile_bio"));
	}
	public void populateProfileWithId(UUID userId) {
		String sql = "INSERT INTO user_id FROM profile";
		
		jdbcTemplate.update(sql, userId);
	}
	
	public void updateUserPassword(UUID userId, String password) {
		String sql = "UPDATE users "
				+ "SET pass = ? "
				+ "WHERE user_id = ?";
		
		jdbcTemplate.update(sql, password, userId);
	}
	
	public void updateUsername(UUID userId, String newUsername) {
		String sql = "UPDATE users "
				+ "SET username = ? "
				+ "WHERE user_id = ?";
		
		jdbcTemplate.update(sql, newUsername, userId);
	}
	public void updateEmail (UUID userId, String newEmail) {
		String sql = "UPDATE users "
				+ "SET email = ? "
				+ "WHERE user_id = ?";	
		
		jdbcTemplate.update(sql, newEmail, userId);
	}
	
	public void updateProfileBio(UUID userId, String profileBio) {
		String sql = "UPDATE profile "
				+ "SET profile_bio = ? "
				+ "WHERE user_id = ?";
		
		jdbcTemplate.update(sql, profileBio, userId);
		
	}
	
	
}
