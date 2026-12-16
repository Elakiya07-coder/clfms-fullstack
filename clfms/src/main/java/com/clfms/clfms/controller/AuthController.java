package com.clfms.clfms.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clfms.clfms.model.User;
import com.clfms.clfms.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Sign up
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "This email is already registered"));
        }
        user.setPassword(encoder.encode(user.getPassword()));
        User saved = userRepository.save(user);
        return ResponseEntity.ok(toSafeMap(saved));
    }

    // Log in 
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User request) {
        return userRepository.findByEmail(request.getEmail())
                .filter(u -> encoder.matches(request.getPassword(), u.getPassword()))
                .<ResponseEntity<?>>map(u -> ResponseEntity.ok(toSafeMap(u)))
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("message", "Wrong email or password")));
    }

    // Never send the password back to the browser
    private Map<String, Object> toSafeMap(User u) {
        return Map.of("id", u.getId(), "name", u.getName(), "email", u.getEmail());
    }
}