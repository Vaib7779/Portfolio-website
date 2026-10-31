package com.example.portfolio.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.portfolio.entity.About;

public interface AboutRepository extends JpaRepository <About,Long> {

}
