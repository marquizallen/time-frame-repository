package com.nexcel.NexcelWebApp.web.display;


import java.util.List;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.SessionAttributes;
import org.springframework.web.bind.annotation.PostMapping;


import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.models.UserAccount;

@SessionAttributes("userAccount")
@RequestMapping("/signUpPage")
@Controller
public class SignUpController {
	
	private final JDBCUserRepository userRepo;

	public SignUpController(JDBCUserRepository userRepo) {
		this.userRepo = userRepo;
	}

	
	@PostMapping
	public String saveUserAccount(
			@ModelAttribute("userAccount") UserAccount userAccount,
			@RequestParam("username")String username,
			@RequestParam("email")String email,
			@RequestParam("confirmEmail")String confirmEmail,
			@RequestParam("password")String password,
			@RequestParam("confirmPassword")String confirmPassword,
			Model model) {
		List<String>usernamesList = userRepo.showAllUsers();
		List<String>emailsList = userRepo.retrieveEmails();

		boolean hasErrors = false;
		
		
		//MISMATCH checkers//
		if(!email.equals(confirmEmail) || confirmEmail.equals(null)) {
			model.addAttribute("emailsMismatch", true);
			hasErrors = true;
		}
		
		if(!password.equals(confirmPassword) || confirmPassword.equals(null)) {
			model.addAttribute("passwordMismatch", true);
			
		}
		
		//ALREADY EXISTS checkers//
		if(usernamesList.contains(username)) {
			model.addAttribute("alreadyExists", true);
			hasErrors = true;
		} 
		//NULL Checkers//
		
		if(username == null || username.isBlank()) {
			model.addAttribute("isNull", true);
			hasErrors = true;		
		}
		
		if(password == null || password.isBlank() && confirmPassword.isBlank()){
			model.addAttribute("isNull", true);
			hasErrors = true;
		}
		
		if(email.isBlank()){
			model.addAttribute("isNull", true);
			hasErrors = true;
		} else if (emailsList.contains(email)) {
		    model.addAttribute("emailExists", true);
		    hasErrors = true;
		}
		
		
		if(hasErrors) {
			return "/signUpPage";
		} else {
			
		userRepo.save(userAccount); 
		System.out.println("Saved user: " + userAccount);
		return "redirect:/signInPage";	
			
		}
		
	
	}


	@ModelAttribute(name = "userAccount")
	public UserAccount userAcc() {
		return new UserAccount();
	}
	
	
	@GetMapping
	public String showSignUp(Model model) {
		
		return "signUpPage";
	}

}
