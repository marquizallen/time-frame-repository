package com.nexcel.NexcelWebApp.web.display;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class SignInController {
	
	@GetMapping("/signInPage")
	public String showSignIn() {
		return "signInPage";
	}
	@GetMapping ("/signUp")
	public String redirectToSignUp() {
		return "signUpPage";
	}
	
}


