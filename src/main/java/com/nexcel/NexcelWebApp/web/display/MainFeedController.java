package com.nexcel.NexcelWebApp.web.display;

import java.security.Principal;
import java.util.UUID;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.nexcel.NexcelWebApp.web.api.Follows.*;
import com.nexcel.NexcelWebApp.web.api.Profile.ProfileService;

import lombok.RequiredArgsConstructor;



@RequiredArgsConstructor
@Controller
public class MainFeedController {
	private final FollowingService followService;
	private final ProfileService profileService;
	
	@GetMapping("/mainFeed")
	public String showMainFeed(Model model, Principal principal) {
		String username = principal.getName();
		UUID userId = followService.retrieveUserId(username);
		
		model.addAttribute("username", principal.getName()); 
		model.addAttribute("userBio", profileService.getUserBio(userId));
		model.addAttribute("followingCount", followService.getFollowingUsernames(userId).size());
		model.addAttribute("followerCount", followService.getFollowersUsernames(userId).size());
		
		return "mainFeed";
		}
		
}
		

	
	
	
	

