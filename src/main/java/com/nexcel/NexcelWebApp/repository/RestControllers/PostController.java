package com.nexcel.NexcelWebApp.repository.RestControllers;

import java.io.IOException;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.nexcel.NexcelWebApp.models.Post;
import com.nexcel.NexcelWebApp.repository.Services.PostRestService;

/*
@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostRestService postService;

    public PostController(PostRestService postService) {
        this.postService = postService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Post> createPost(
            @RequestParam("caption") String caption,
            @RequestParam("image") MultipartFile image
    ) throws IOException {

        Long userId = 1L; // Replace with authenticated user

        Post post = postService.createPost(caption, image, userId);

        return ResponseEntity.ok(post);
    }
}
*/
