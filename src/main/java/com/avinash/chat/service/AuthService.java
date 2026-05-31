package com.avinash.chat.service;

import com.avinash.chat.config.JwtUtil;
import com.avinash.chat.dto.AuthResponse;
import com.avinash.chat.dto.LoginRequest;
import com.avinash.chat.dto.RegisterRequest;
import com.avinash.chat.model.User;
import com.avinash.chat.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request){
        if(userRepository.existsByUsername(request.getUsername()) ||
                userRepository.existsByEmail(request.getEmail()))
                throw new IllegalArgumentException("User already exists");
        User user = User.builder().username(request.getUsername())
                    .email(request.getEmail())
                    .password(passwordEncoder.encode(request.getPassword()))
                    .createdAt(LocalDateTime.now())
                    .build();
        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getUsername());
        return AuthResponse.builder().token(token).
                username(user.getUsername()).message("User registered successfully")
                .build();
    }

    public AuthResponse login(LoginRequest request){
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new IllegalArgumentException("Invalid User"));
        if(!passwordEncoder.matches(request.getPassword(), user.getPassword()))
            throw new IllegalArgumentException("Invalid User");
        String token = jwtUtil.generateToken(user.getUsername());
        return AuthResponse.builder().token(token).
                username(user.getUsername()).message("User logged in successfully")
                .build();
    }
}
