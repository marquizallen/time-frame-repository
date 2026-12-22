package com.nexcel.NexcelWebApp.web.api;

import java.security.Principal;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.nexcel.NexcelWebApp.models.UserAccount;
import com.nexcel.NexcelWebApp.models.REST.UserProfileDto;
import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.repository.Services.UserConfigService;


@RestController
@RequestMapping("/api/users")
public class UserProfileRestController {
    @Autowired
    private JDBCUserRepository repo;
    
    @Autowired
    private UserConfigService userConfigService;
    
    @GetMapping("/{username}")
    public ResponseEntity<UserProfileDto> getUserProfile(
            @PathVariable String username,
            Principal principal) {

        UserAccount user = repo.findByUser(username);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        UUID userId = repo.getUserId(user);
        List<Long>postId = repo.retrievePostIds(userId);

        UserProfileDto dto = new UserProfileDto();
        dto.username = user.getUsername();
        dto.profileBio = userConfigService.getProfileBio(userId);
      
        dto.posts = repo.displayContents(postId);

        // ✅ Determine if the current logged-in user is following this profile
        if (principal != null) {
            UserAccount currentUser = repo.findByUser(principal.getName());
            if (currentUser != null) {
                UUID currentUserId = repo.getUserId(currentUser);
               
            }
        }

        return ResponseEntity.ok(dto);
    }
}


