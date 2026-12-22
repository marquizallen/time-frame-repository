package com.nexcel.NexcelWebApp.web.display;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
	
	@Override
	public void addViewControllers(ViewControllerRegistry registry) {
		registry.addViewController("/").setViewName("signInPage");
		registry.addViewController("/login").setViewName("signInPage");
		registry.addViewController("/profile").setViewName("profilePage");
		registry.addViewController("/otherUserProfile").setViewName("otherUserProfile");

	}

}
