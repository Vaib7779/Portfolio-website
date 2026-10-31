 package com.example.portfolio.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.portfolio.entity.About;
import com.example.portfolio.service.AboutService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class AboutController {

	
	private final AboutService aboutService;

    public AboutController(AboutService aboutService) {
        this.aboutService = aboutService;
    }
    
@GetMapping("/about")
public List<About> getAbout() {
    return aboutService.getAbout();
}

@PostMapping("/about")
public About saveAbout(@RequestBody About about) {
	return aboutService.saveAbout(about);
}

}
