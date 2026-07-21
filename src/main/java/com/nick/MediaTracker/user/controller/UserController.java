package com.nick.MediaTracker.user.controller;

import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;

import com.nick.MediaTracker.common.dto.ApiResponse;
import com.nick.MediaTracker.user.service.UserService;
import com.nick.MediaTracker.auth.dto.request.UserProfileUpdateDto;
import com.nick.MediaTracker.auth.dto.response.UserProfileResponseDto;

import jakarta.validation.Valid;

import com.nick.MediaTracker.auth.service.*;
import com.nick.MediaTracker.user.dto.UserStatsResponseDto;

@RestController
@RequestMapping("/users")
public class UserController {
    private final UserService userService;  
    
    public UserController(UserService userService) {  
        this.userService = userService;  
    }  
    @GetMapping("/me")
    public ApiResponse<UserProfileResponseDto> getUser(){
        return ApiResponse.success(userService.getUser());
    }

    @PutMapping("/me")
    public ApiResponse<UserProfileResponseDto> updateUser(@Valid @RequestBody UserProfileUpdateDto dto){
        return ApiResponse.success("Profile updated", userService.updateUser(dto));
    }

    @GetMapping("/me/stats")
    public ApiResponse<UserStatsResponseDto> getStats() {
        return ApiResponse.success(userService.getStats());
    }

    // @PostMapping("/change-password")
    // public ApiResponse<UserProfileResponseDto> updatePassword(@Valid @RequestBody ChangePasswordRequestDto dto){
    //     return ApiResponse.success("Password updated", userService.updatePassword(dto));
    // }
}
