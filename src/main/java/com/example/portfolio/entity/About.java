package com.example.portfolio.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class About {
@Id
@GeneratedValue(strategy =GenerationType.IDENTITY)
	private Long id;
private String name;
private String role;
private String description;
private String skills;
private String number;
private String email;
private String education;


public String getName() {
	return name;
}
public void setName(String name) {
	this.name = name;
}

public String getRole() {
	return role;
}

public void setRole(String role) {
	this.role = role;
}

public String getDescription (){
	return description;
}

public void setDescription(String description) {
	this.description=description;
}
public String getSkills() {
	return skills;
}
public void setSkills(String skills) {
	this.skills = skills;
}
public String getNumber() {
	return number;
}
public void setNumber(String number) {
	this.number = number;
}
public String getEmail() {
	return email;
}
public void setEmail(String email) {
	this.email = email;
}
public String getEducation() {
	return education;
}
public void setEducation(String education) {
	this.education = education;
}

}
