package com.nexcel.NexcelWebApp.web.display;
import java.util.List;
import java.util.UUID;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.nexcel.NexcelWebApp.models.Profile;
import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.models.REST.UpdateCredentialsDTO;
import com.nexcel.NexcelWebApp.repository.Services.UserConfigService;
import com.nexcel.NexcelWebApp.repository.Services.UserService;
import com.nexcel.NexcelWebApp.web.api.Profile.ProfileService;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@RequiredArgsConstructor
@Controller
public class SettingsController {

	
	private final UserConfigService userConfigService;
	private final UserService userService;
	private final ProfileService profileService;
	private final PasswordEncoder passwordEncoder;
	private final UserDetailsService userDetailsService;

	@PostMapping("/changeUsername")
	public String updateUsername(
	        @ModelAttribute("updateCredentialsDTO") UpdateCredentialsDTO form,
	        BindingResult result,
	        HttpServletRequest request,
	        Authentication authentication
	        ,Model model) {
		
		String username = authentication.getName();
	    UUID userId = userService.getUserId(username);
	    List<String> usernames = userService.getAllUsernames();

	    // Validate matching usernames
	    if (!form.getNewUsername().equals(form.getConfirmUsername())) {
	        result.rejectValue("confirmUsername", "mismatch", "Usernames do not match.");
	        
	        model.addAttribute("mismatch", true);
	        populateSettingsPage(model);
	        
	        return "settingsPage";
	      }
	    
	    if(usernames.contains(form.getNewUsername())) {
	    	model.addAttribute("alreadyExists", true);
	    	populateSettingsPage(model);
	    	
	    	return "settingsPage";
	    }
	    if(form.getNewUsername().isBlank()) {
	    	model.addAttribute("isNull", true);
	    	populateSettingsPage(model);
	    	
	    	return "settingsPage";
	    }
	    
	    

	    // Update username in the database
	    userConfigService.updateUsername(userId, form.getNewUsername());

	    // Reload the updated user
	    UserDetails userDetails =
	            userDetailsService.loadUserByUsername(form.getNewUsername());

	    // Create a new Authentication using the updated username
	    Authentication newAuth = new UsernamePasswordAuthenticationToken(
	            userDetails,
	            authentication.getCredentials(),
	            userDetails.getAuthorities());

	    // Preserve any request details (IP address, session ID, etc.)
	    ((UsernamePasswordAuthenticationToken) newAuth)
	            .setDetails(authentication.getDetails());

	    // Replace the SecurityContext
	    SecurityContextHolder.getContext().setAuthentication(newAuth);

	    System.out.println("Username successfully changed to: " + form.getNewUsername());
	    

	    return "redirect:/settingsPage";
	}
	
	
	@PostMapping("/changeBio")
	public String updateUserBio(
			@ModelAttribute("profile")Profile profile, 
			UserAccount userAccount) {
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String username = authentication.getName();
		UserAccount user = userService.findAccountByUsername(username);
		
		UUID id = user.getId();
		String userBio = profile.getProfileBio();
		
		userConfigService.updateProfileBio(id, userBio);
		
		return "redirect:/settingsPage";
	}
	
	
	@PostMapping("/enterPassword")
	public String enterCurrentPassword(
	        @RequestParam("passwordInput") String passwordInput,
	        Model model,
	        RedirectAttributes ra) {

	    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
	    String username = authentication.getName();

	    UserAccount user = userService.findAccountByUsername(username);

	    if (!passwordEncoder.matches(passwordInput, user.getPassword())) {
	        ra.addFlashAttribute("passwordOK", false);
	        ra.addFlashAttribute("showPasswordForm", true);
	        
	        return "redirect:/settingsPage";
	    } else {
	        ra.addFlashAttribute("passwordOK", true);
	     
	    }
	    

	    return "redirect:/settingsPage";
	}
	
	@PostMapping("/changePassword")
	public String updatePassword(
	        @ModelAttribute("userAccount") UserAccount userAccount,
	        @RequestParam("confirmNewPassword") String confirmNewPassword,
	        RedirectAttributes ra) {

	    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
	    String username = authentication.getName();

	    UserAccount user = userService.findAccountByUsername(username);
	    UUID id = user.getId();

	    String newPassword = userAccount.getPassword();

	    if (!newPassword.equals(confirmNewPassword)) {
	        ra.addFlashAttribute("passwordMismatch", true);
	        ra.addFlashAttribute("passwordOK", true);

	        return "redirect:/settingsPage";
	    }
	    if(newPassword.isBlank()) {
	    	ra.addFlashAttribute("passwordMismatch", true);
	    	ra.addFlashAttribute("passwordOK", true);
	    	
	    	return "redirect:/settingsPage";
	    }

	    String encodedPassword = passwordEncoder.encode(newPassword);

	    userConfigService.updateUserPassword(id, encodedPassword);

	    ra.addFlashAttribute("passwordChanged", true);

	    return "redirect:/settingsPage";
	}
	
	@PostMapping("/deleteProfilePic")
	public String deleteProfilePicture(UserAccount userAccount) {
		 Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		 String username = authentication.getName();
		 UserAccount user = userService.findAccountByUsername(username);
		 UUID userId = user.getId();
		 
		 profileService.deleteProfilePhoto(userId);
		 
		 return "redirect:/settingsPage";
		 	 
		
		
	}
	
	@PostMapping("/changeEmail")
	public String updateEmail(
			@ModelAttribute("updateCredentialsDto")UpdateCredentialsDTO form,  BindingResult result, Model model) {
		
		List<String>emails = userService.findAllUserEmails();

		
		if(emails.contains(form.getNewEmail())) {
			model.addAttribute("emailExists", true);
			populateSettingsPage(model);
			
			return "settingsPage";
			
		}
		if(form.getNewEmail().isBlank()) {
			model.addAttribute("emailIsNull", true);
			populateSettingsPage(model);
			
			return "settingsPage";
			
		}
		
		
		if(!form.getNewEmail().equals(form.getConfirmEmail())) {
			result.rejectValue("confirmEmail","email.mismatch" , "Email does not match");
			System.out.println("Emails doesnt match.");
			
			populateSettingsPage(model);
			model.addAttribute("showChangeEmailForm", true);
			
			return "settingsPage";		
		} 
		else 
		{
		
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		String username = authentication.getName();
		UUID userId = userService.getUserId(username);
		
		userConfigService.updateEmail(userId, form.getNewEmail());
		populateSettingsPage(model);
		return "settingsPage";
		
	}
		
	}
	
	private void populateSettingsPage(Model model) {
	    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
	    String username = authentication.getName();
	    UUID userId = userService.getUserId(username);
	    UserAccount user = userService.findAccountByUsername(username);
	    Profile profile = profileService.getProfileById(userId);
	   
	    /*
	     *
	    //CREDENTIALS MISMATCH MODEL ATTRIBUTES HANDLERS // 
	    ///
	     */
	    if (!model.containsAttribute("updateCredentialsDto")) {
	        model.addAttribute("updateCredentialsDto", new UpdateCredentialsDTO());
	    }
	    if(!model.containsAttribute("userAccount")) {
	    	
	    	model.addAttribute("userAccount", new UserAccount());
	    }
	    if (!model.containsAttribute("showChangeEmailForm")) {
	        model.addAttribute("showChangeEmailForm", false);
	    }

	    if (!model.containsAttribute("showPasswordForm")) {
	        model.addAttribute("showPasswordForm", false);
	    }

	    //- CREDENTIALS MISMATCH MODEL ATTRIBUTES END HERE--//
	    
	    /*
	     * 
	     */
	    //REGULAR Model Attributes//
	    
	    model.addAttribute("profile", profile);
	    model.addAttribute("username", username);
	    model.addAttribute("email", user.getEmail());
	    model.addAttribute("profileBio", profile.getProfileBio());
	   
	}
	
	@GetMapping("/settingsPage")
	public String showSettingsPage(Model model) {
	    populateSettingsPage(model);
	    return "settingsPage";
	
	
		
	//	if(user.equals(null)) {
	//		return "redirect:/mainFeed";
	//	}
		
	//	System.out.println(user.getUsername());

		
	}
}
