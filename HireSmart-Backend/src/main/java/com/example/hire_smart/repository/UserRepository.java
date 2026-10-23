package com.example.hire_smart.repository;

import com.example.hire_smart.entity.User;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


public interface UserRepository extends JpaRepository<User, Long>{
	 Optional<User> findByEmail(String email);
	
	boolean existsByEmail(String email);
} 


