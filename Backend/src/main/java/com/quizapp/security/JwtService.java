//package com.quizapp.security;
//
//import com.quizapp.config.JwtProperties;
//import io.jsonwebtoken.*;
//import org.springframework.stereotype.Component;
//
//import java.util.Date;
//
//@Component
//public class JwtService {
//
//    private final JwtProperties jwtProperties;
//
//    public JwtService(JwtProperties jwtProperties) {
//        this.jwtProperties = jwtProperties;
//    }
//
//    @SuppressWarnings("deprecation")
//	public String generateToken(String username) {
//        return Jwts.builder()
//                .setSubject(username)
//                .setIssuedAt(new Date(System.currentTimeMillis()))
//                .setExpiration(new Date(System.currentTimeMillis() + jwtProperties.getExpiration()))
//                .signWith(SignatureAlgorithm.HS256, jwtProperties.getSecret())
//                .compact();
//    }
//
//    @SuppressWarnings("deprecation")
//	public String extractUsername(String token) {
//        return Jwts.parser()
//                .setSigningKey(jwtProperties.getSecret())
//                .parseClaimsJws(token)
//                .getBody()
//                .getSubject();
//    }
//}
