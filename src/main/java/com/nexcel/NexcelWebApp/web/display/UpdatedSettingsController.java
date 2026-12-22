package com.nexcel.NexcelWebApp.web.display;

import java.security.Principal;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.repository.Services.UserConfigService;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class UpdatedSettingsController {
	
	@Autowired
	private JDBCUserRepository repo;
	
	@Autowired
	private UserConfigService userConfigService;
	
	private final PasswordEncoder passwordEncoder;
	
	public UpdatedSettingsController(PasswordEncoder passwordEncoder) {
		this.passwordEncoder = passwordEncoder;
	}
	
	@GetMapping ("/updatedSettings")
		public String showUpdatedSettingsPage (
				Model model,
				Principal principal,
				UserAccount user) {
		
			Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
			String username = authentication.getName();
			user = repo.findByUser(username);
			UUID userId = user.getId();
			
			UserAccount updatedUser = repo.findUserById(userId);
			
			model.addAttribute("userAccount", updatedUser);
			model.addAttribute("username", updatedUser.getUsername());
			
			return "updatedSettings";
			}
		}

