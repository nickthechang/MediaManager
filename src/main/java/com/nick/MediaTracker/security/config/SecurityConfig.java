package com.nick.MediaTracker.security.config;
import org.springframework.context.annotation.Bean;  
import org.springframework.context.annotation.Configuration;  
import org.springframework.http.HttpMethod;  
import org.springframework.security.config.annotation.web.builders.HttpSecurity;  
import org.springframework.security.config.http.SessionCreationPolicy;  
import org.springframework.security.web.SecurityFilterChain;  
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;

import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.nick.MediaTracker.security.jwt.JwtAuthenticationFilter;
import com.nick.MediaTracker.security.jwt.JwtService;

import java.util.List;

@Configuration  
public class SecurityConfig {
    private final JwtService jwtService;  
  
    public SecurityConfig(JwtService jwtService) {  
        this.jwtService = jwtService;  
    }  
    
    @Bean  
    public JwtAuthenticationFilter jwtAuthenticationFilter() {  
        return new JwtAuthenticationFilter(jwtService);  
    }  
    
    @Bean  
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {  
        http  
        .csrf(csrf -> csrf.disable())  
        
        .sessionManagement(session ->  
            session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)  
        )  
        
        .authorizeHttpRequests(auth -> auth  
        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()  
        .requestMatchers("/auth/register", "/auth/login", "/auth/forgot-password", "/auth/reset-password").permitAll()  
        .requestMatchers("/media/**").hasAnyRole("USER", "ADMIN")   
        .requestMatchers("/admin/**").hasRole("ADMIN")  
        .requestMatchers("/actuator/**").permitAll()
        .requestMatchers(HttpMethod.GET, "/api/external/**").permitAll()
        .requestMatchers("/swagger-ui/**", "/swagger-ui.html","/v3/api-docs/**").permitAll()
        .anyRequest().authenticated()  
        )  
        
        .addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);  
        
        return http.build();  
    }  

    @Bean  
    public CorsConfigurationSource corsConfigurationSource() {  
        CorsConfiguration config = new CorsConfiguration();  
        
        config.setAllowedOrigins(List.of("http://localhost:4200"));  
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));  
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));  
        config.setAllowCredentials(true);  
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();  
        source.registerCorsConfiguration("/**", config);  
        
        return source;  
    }  
}
