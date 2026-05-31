package com.avinash.chat.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtUtil {
    @Value("${app.jwt.secret}")
    private String secret;

    @Value("${app.jwt.expiration}")
    private long expiration;

    private SecretKey key;

    @PostConstruct
    public void init(){
        key = Keys.hmacShaKeyFor(secret.getBytes());
    }

    public String generateToken(String username) {
        return Jwts.builder().subject(username).
                issuedAt(new Date()).expiration(new Date(System.currentTimeMillis() + expiration)).
                signWith(key).compact();
    }

    private Claims getClaims(String token){
        return Jwts.parser().verifyWith(key)
                .build().parseSignedClaims(token).getPayload();
    }

    public String extractUsername(String token){
        return getClaims(token).getSubject();
    }

    public boolean isTokenValid(String token, String username){
        try {
            return getClaims(token).getSubject().equals(username);
        } catch (Exception e) {
            return false;
        }
    }
}