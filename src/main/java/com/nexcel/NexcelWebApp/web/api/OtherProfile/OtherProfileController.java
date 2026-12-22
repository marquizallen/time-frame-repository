package com.nexcel.NexcelWebApp.web.api.OtherProfile;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.security.Principal;
import java.util.UUID;

import org.springframework.ui.Model;
import com.nexcel.NexcelWebApp.web.api.Follows.FollowingService;

import lombok.RequiredArgsConstructor;

import com.nexcel.NexcelWebApp.models.Profile;
import com.nexcel.NexcelWebApp.models.UserAccount;

@RequiredArgsConstructor
@Controller
public class OtherProfileController {
	private final OtherProfileService otherProfileService;
	private final FollowingService followingService;
	
	
	@GetMapping("/otherProfile")
	public String showOtherUserProfile(
	        @RequestParam String username,
	        Principal principal,
	        Model model
	) {

	    UserAccount user = otherProfileService.findUserByUsername(username);
	    UUID userId = user.getId();
	    Profile userProfile = otherProfileService.findOtherProfileById(userId);

	    model.addAttribute("username", user.getUsername());
	    model.addAttribute("profileBio", userProfile.getProfileBio());
	    model.addAttribute("following", followingService.getUserFollowingId(userId).size());
	    model.addAttribute("followers", followingService.getUserFollowersId(userId).size());
	    model.addAttribute("currentUsername", principal.getName());
	    
	    System.out.println(principal.getName());
	    
	    return "otherUserProfile";
	}
}
