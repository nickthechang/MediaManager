package com.nick.MediaTracker.auth.controller;

import org.springframework.http.HttpStatus;  
import org.springframework.http.ResponseEntity;  
import org.springframework.web.bind.annotation.*;

import com.nick.MediaTracker.auth.service.AuthService;
import com.nick.MediaTracker.common.dto.*;
import com.nick.MediaTracker.auth.dto.request.AuthRequestDto;
import com.nick.MediaTracker.auth.dto.request.ChangePasswordRequestDto;
import com.nick.MediaTracker.auth.dto.request.ForgotPasswordRequestDto;
import com.nick.MediaTracker.auth.dto.request.RegisterRequestDto;
import com.nick.MediaTracker.auth.dto.request.ResetPasswordRequestDto;
import com.nick.MediaTracker.auth.dto.response.AuthResponseDto;

import jakarta.validation.Valid;  

@RestController  
@RequestMapping("/auth")  
public class AuthController {
        
    private final AuthService authService;  
    
    public AuthController(AuthService authService) {  
        this.authService = authService;  
    }  
    
    @PostMapping("/register")  
    @ResponseStatus(HttpStatus.CREATED)  
    public ApiResponse<String> register(@Valid @RequestBody RegisterRequestDto request) {  
        authService.register(request);  
        return ApiResponse.success("User registered", "OK");  
    }  
    
    @PostMapping("/login")  
    public ResponseEntity<ApiResponse<AuthResponseDto>> login(@Valid @RequestBody AuthRequestDto request) {  
        String token = authService.login(request);  
        
        if (token == null) {  
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)  
            .body(ApiResponse.error("Invalid username or password"));  
        }  
        
        return ResponseEntity.ok(  
            ApiResponse.success("Login successful", new AuthResponseDto(token))  
        );  
    }  

    @PostMapping("/change-password")
    public ApiResponse<String> changePassword(@Valid @RequestBody ChangePasswordRequestDto request){
        authService.changePassword(request);
        return ApiResponse.success("Password changed", "OK");
    }

    @PostMapping("/forgot-password")
    public ApiResponse<String> forgotPassword(@Valid @RequestBody ForgotPasswordRequestDto request){
        authService.forgotPassword(request);
        return ApiResponse.success("If that email exists, a reset link has been sent", "OK");
    }

    @PostMapping("/reset-password")
    public ApiResponse<String> resetPassword(@Valid @RequestBody ResetPasswordRequestDto request){
        authService.resetPassword(request);
        return ApiResponse.success("Password reset", "OK");
    }


}
