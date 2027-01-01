package com.nick.MediaTracker.auth.mapper;
import org.springframework.stereotype.Component;

import com.nick.MediaTracker.auth.dto.response.UserProfileResponseDto;
import com.nick.MediaTracker.auth.model.*;
import com.nick.MediaTracker.user.model.User;

@Component
public class UserMapper {
    public UserProfileResponseDto toResponseDto(User user){
        return new UserProfileResponseDto(
            user.getId(),
            user.getUsername(),
            user.getEmail(),
            user.getProfileImageUrl(),
            user.getCreatedAt()
        );
    }

    // public User toEntity(UserRequestDto dto){
    //     User user = new User();
    //     user.setUsername(dto.getUsername());
    //     user.setEmail(dto.getEmail());
    //     user.setRole(dto.getRole());
    //     user.setProfileImageUrl(dto.getProfileImageUrl());
    // }
}
