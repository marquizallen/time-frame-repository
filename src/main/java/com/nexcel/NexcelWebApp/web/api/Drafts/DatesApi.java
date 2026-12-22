package com.nexcel.NexcelWebApp.web.api.Drafts;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.http.ResponseEntity;
import java.util.List;

import com.nexcel.NexcelWebApp.models.Months;

@RestController
@RequestMapping("/dates")
public class DatesApi {
	
	@GetMapping ("/months")
	public ResponseEntity<List<Months>>months(){	
		return ResponseEntity.ok(List.of(Months.values()));
	}
	
	

}
