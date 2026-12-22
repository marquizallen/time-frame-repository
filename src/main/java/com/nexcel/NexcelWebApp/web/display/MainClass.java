package com.nexcel.NexcelWebApp.web.display;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder.BCryptVersion;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

public class MainClass {
	
	private static PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

	
	public static void main(String[]args) {
		
		String password = "12";
		String encodedPass = passwordEncoder.encode(password);
		
		System.out.println(encodedPass);
		

		
		
		
		
		
	
			
	}
	
}
