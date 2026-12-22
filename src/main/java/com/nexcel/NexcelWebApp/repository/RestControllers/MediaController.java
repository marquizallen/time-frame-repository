package com.nexcel.NexcelWebApp.repository.RestControllers;
import java.io.IOException;
import java.util.Map;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.nexcel.NexcelWebApp.repository.JDBCUserRepository;
import com.nexcel.NexcelWebApp.repository.Services.PostRestService;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.nexcel.NexcelWebApp.models.Post;


@RestController
@RequestMapping("/api/media")
public class MediaController {

    private final Cloudinary cloudinary;
    private final JDBCUserRepository repo;

    public MediaController(Cloudinary cloudinary, JDBCUserRepository repo) {
        this.cloudinary = cloudinary;
        this.repo = repo;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> uploadImage(
            @RequestParam("username") String username,
            @RequestParam("image") MultipartFile file
    ) throws IOException {

        // 1️⃣ Upload to Cloudinary
        Map uploadResult = cloudinary.uploader().upload(
                file.getBytes(),
                ObjectUtils.emptyMap()
        );

        String imageUrl = uploadResult.get("secure_url").toString();

        // 2️⃣ Create post
        Long postId = repo.createPost(username);

        // 3️⃣ Insert media record
        repo.addMedia(postId, imageUrl);
        System.out.println(postId);
        System.out.println(imageUrl);

        return ResponseEntity.ok(Map.of(
                "postId", postId,
                "imageUrl", imageUrl
         ));
       }
}
