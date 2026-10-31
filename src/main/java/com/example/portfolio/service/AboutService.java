package com.example.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.portfolio.entity.About;
import com.example.portfolio.repository.AboutRepository;

@Service
public class AboutService {
private final AboutRepository aboutRepository;

public AboutService(AboutRepository aboutRepository) {
	this.aboutRepository=aboutRepository;
}
	public About saveAbout(About about) {
	    return aboutRepository.save(about);
	  
	}   
	    public List<About> getAbout() {
	        return aboutRepository.findAll();
	    }

}
