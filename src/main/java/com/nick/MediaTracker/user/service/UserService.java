package com.nick.MediaTracker.user.service;

import org.springframework.security.core.context.SecurityContextHolder;

import com.nick.MediaTracker.media.exception.MediaNotFoundException;
import com.nick.MediaTracker.user.model.User;
import com.nick.MediaTracker.user.repository.UserRepository;
import com.nick.MediaTracker.auth.dto.request.UserProfileUpdateDto;
import com.nick.MediaTracker.auth.dto.response.UserProfileResponseDto;
import com.nick.MediaTracker.auth.exception.UserAlreadyExistsException;
import com.nick.MediaTracker.auth.mapper.*;
import org.springframework.stereotype.Service;  

import java.time.LocalDate;

import com.nick.MediaTracker.media.repository.MediaRepository;
import com.nick.MediaTracker.media.entry.repository.MediaWatchEntryRepository;
import com.nick.MediaTracker.user.dto.UserStatsResponseDto;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final MediaRepository mediaRepository;
    private final MediaWatchEntryRepository watchEntryRepository;

    public UserService(UserRepository userRepository, UserMapper userMapper, MediaRepository mediaRepository, MediaWatchEntryRepository watchEntryRepository){
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.mediaRepository = mediaRepository;
        this.watchEntryRepository = watchEntryRepository;
    }

    public UserProfileResponseDto getUser() {  
        User user = getLoggedInUser();
        return userMapper.toResponseDto(user);
    }  

    private User getLoggedInUser(){
        String username = SecurityContextHolder.getContext()  
            .getAuthentication()  
            .getName();  
        
        return userRepository.findByUsername(username)  
            .orElseThrow(() -> new RuntimeException("User not found"));  
    }

    public UserProfileResponseDto updateUser(UserProfileUpdateDto dto){
        User user = getLoggedInUser();
        
        User existingUser = userRepository.findByUsername(user.getUsername())
            .orElseThrow(()->{
                return new MediaNotFoundException("User not found");
            });

        if (!existingUser.getUsername().equals(dto.getUsername())
            && userRepository.findByUsername(dto.getUsername()).isPresent()) {
            throw new UserAlreadyExistsException("Username already exists");
        }

        if (!existingUser.getEmail().equals(dto.getEmail())
            && userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Email already exists");
        }

        existingUser.setUsername(dto.getUsername());
        existingUser.setEmail(dto.getEmail());
        existingUser.setProfileImageUrl(dto.getProfileImageUrl());
        
        User savedUser = userRepository.save(existingUser);
        return userMapper.toResponseDto(savedUser);

    }

    public UserStatsResponseDto getStats() {
        User user = getLoggedInUser();

        int currentYear = LocalDate.now().getYear();
        LocalDate startOfYear = LocalDate.of(currentYear, 1, 1);
        LocalDate startOfNextYear = LocalDate.of(currentYear + 1, 1, 1);

        long totalMedia = mediaRepository.countByUser(user);

        long totalWatchEntries = watchEntryRepository.countByUser(user);

        long watchedThisYear = watchEntryRepository
                        .countByUserAndWatchedDateGreaterThanEqualAndWatchedDateLessThan(
                                user,
                                startOfYear,
                                startOfNextYear
                        );

        Double averageRating = watchEntryRepository.findAverageRatingByUser(user);

        return new UserStatsResponseDto(
                totalMedia,
                totalWatchEntries,
                watchedThisYear,
                averageRating
        );
    }

}

