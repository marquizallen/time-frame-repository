package com.nexcel.NexcelWebApp.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.User;

import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;


import java.util.List;
import java.util.ArrayList;
import java.util.Arrays;

@EnableWebSecurity
@Configuration
public class SecurityConfig {
	
	
	
	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}
	/*
	
	@Bean
	public UserDetailsService userDetailsService(PasswordEncoder encoder) {
		List<UserDetails>userList = new ArrayList<>();
		
		userList.add(new User(
				"userAdmin", encoder.encode("b"),
				Arrays.asList(new SimpleGrantedAuthority("ROLE_USER"))));
				return new InMemoryUserDetailsManager(userList);
	}
	*/
	
	@Bean
	public UserDetailsService userDetailsService(JDBCUserRepository userRepo) {
		return username -> {
			UserAccount user = userRepo.getUserFromDatabase(username);
			if (user == null) {
			throw new UsernameNotFoundException("User " + username + "not found");
		}
			
			return org.springframework.security.core.userdetails.User.builder()
					.username(user.getUsername())
					.password(user.getPassword())
					.build();
			
	};
}

	
	
	
	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
		http
		.authorizeHttpRequests(auth -> auth
				.requestMatchers("/styling/**", "/signInPage", "/signUpPage").permitAll()
				.anyRequest().authenticated())
		
		.formLogin(form -> form
				.loginPage("/signInPage")
				.loginProcessingUrl("/login")
				.defaultSuccessUrl("/mainFeed", true)
				)
				.logout(logout -> logout
				.logoutSuccessUrl("/")
				.permitAll()
				);
		
		
		return http.build();
		
		
	}
}


