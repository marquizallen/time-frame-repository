package com.nexcel.NexcelWebApp.repository.Services;

import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

import java.util.List;
import java.util.UUID;

import org.springframework.security.core.Authentication;


@Service
public class UserService {
	
	private final JDBCUserRepository repo;
	
	public UserService(JDBCUserRepository repo) {
		this.repo = repo;}
	
	
	
	public UserAccount findAccountByUsername(String username) {
		return repo.findByUser(username);
		
	}
	public List<String>findAllUserEmails(){
		return repo.retrieveEmails();
	}
	
	public UUID getUserId(String username) {
		return repo.retrieveUserId(username);
	}
	
	public List<String>getAllUsernames() {
		return repo.showAllUsers();
		
	}

	
	
	

}
