package com.nexcel.NexcelWebApp.web.display;

import java.security.Principal;
import java.util.UUID;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;


import com.nexcel.NexcelWebApp.repository.Services.UserService;
import com.nexcel.NexcelWebApp.web.api.Follows.FollowingService;

import lombok.RequiredArgsConstructor;

import com.nexcel.NexcelWebApp.models.Profile;

import com.nexcel.NexcelWebApp.web.api.Profile.ProfileService;


@RequiredArgsConstructor
@Controller
public class ProfileController {
	
	private final ProfileService profileService;
	private final UserService userService;
	private final FollowingService followService;
	
	
	
	@GetMapping("/profile")
	public String showProfilePage(Model model, 
			Principal principal
			) {
		String username = principal.getName();
		UUID userId = userService.getUserId(username);
		Profile userProfile = profileService.getProfileById(userId);
	
		model.addAttribute("username", principal.getName());		
		model.addAttribute("profileBio", userProfile.getProfileBio());
		model.addAttribute("following", followService.getUserFollowingId(userId).size());
		model.addAttribute("followers", followService.getUserFollowersId(userId).size());

		return "profilePage";
		
	}

}
