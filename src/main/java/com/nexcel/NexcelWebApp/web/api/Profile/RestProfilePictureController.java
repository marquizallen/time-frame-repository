package com.nexcel.NexcelWebApp.web.api.Profile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.utils.ObjectUtils;
import com.cloudinary.Cloudinary;

import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;


@RestController
@RequestMapping("/api/uploadProfilePic")
public class RestProfilePictureController {
	private final Cloudinary cloudinary;
	private final ProfileService profileService;
	private final JDBCUserRepository repo;
	
	public RestProfilePictureController(
			Cloudinary cloudinary, 
			ProfileService profileService, 
			JDBCUserRepository repo) {
		
		this.cloudinary = cloudinary;
		this.profileService = profileService;
		this.repo = repo;
		
	}
	
	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<?>uploadProfilePhoto(@RequestParam("image") MultipartFile file) throws IOException {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		UUID userId = repo.findByUser(authentication.getName()).getId();
		
		List<UUID>profilePhotoTable = profileService.retrieveAllUserIds();
		
		
		
		Map uploadResult = cloudinary.uploader().upload (
				file.getBytes(),
				ObjectUtils.emptyMap());
		String photoUrl = uploadResult.get("secure_url").toString();
		
		if(!profilePhotoTable.contains(userId)) {
			profileService.uploadPhoto(userId, photoUrl);
		} else {
			profileService.updatePhoto(userId, photoUrl);
		}

		return ResponseEntity.ok(Map.of("photoUrl", photoUrl));
	
	}		

}
	
