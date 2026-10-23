package com.example.hire_smart.services;

import com.example.hire_smart.dto.AuthResponse;
import com.example.hire_smart.dto.LoginRequest;
import com.example.hire_smart.dto.RegisterRequest;
import com.example.hire_smart.dto.UserResponse;
import com.example.hire_smart.entity.CandidateProfile;
import com.example.hire_smart.entity.RecruiterProfile;
import com.example.hire_smart.entity.User;
import com.example.hire_smart.repository.CandidateProfileRepository;
import com.example.hire_smart.repository.RecruiterProfileRepository;
import com.example.hire_smart.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
public class AuthServices {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthServices(
            UserRepository userRepository,
            CandidateProfileRepository candidateProfileRepository,
            RecruiterProfileRepository recruiterProfileRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.candidateProfileRepository = candidateProfileRepository;
        this.recruiterProfileRepository = recruiterProfileRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserResponse register(RegisterRequest request) {

        if (request == null
                || request.getFullName() == null
                || request.getFullName().isBlank()
                || request.getEmail() == null
                || request.getEmail().isBlank()
                || request.getPassword() == null
                || request.getPassword().length() < 6) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Full name, email and password of at least 6 characters are required"
            );
        }

        String fullName = request.getFullName().trim();
        String email = request.getEmail().trim().toLowerCase();
        String password = request.getPassword();

        if (!email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please enter a valid email address"
            );
        }

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        String role = "CANDIDATE";
        if (request.getRole() != null && "RECRUITER".equalsIgnoreCase(request.getRole().trim())) {
            role = "RECRUITER";
        }

        User user = new User();
        user.setFullName(fullName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);

        User savedUser = userRepository.save(user);

        // Auto-create initial profile for the registered user
        if ("CANDIDATE".equals(role)) {
            CandidateProfile profile = new CandidateProfile();
            profile.setUser(savedUser);
            profile.setHeadline("Software Engineer");
            candidateProfileRepository.save(profile);
        } else if ("RECRUITER".equals(role)) {
            RecruiterProfile profile = new RecruiterProfile();
            profile.setUser(savedUser);
            profile.setCompanyName("Hiring Organization");
            recruiterProfileRepository.save(profile);
        }

        return new UserResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }

    public AuthResponse login(LoginRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email and password are required");
        }

        String email = request.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        String token = "Bearer-" + UUID.randomUUID().toString();
        UserResponse userResponse = new UserResponse(user.getId(), user.getFullName(), user.getEmail(), user.getRole());

        return new AuthResponse(token, userResponse);
    }
}
