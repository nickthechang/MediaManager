package com.nick.MediaTracker.auth.dto.request;

import jakarta.validation.constraints.NotBlank;  
import jakarta.validation.constraints.Email;


public class UserProfileUpdateDto {
    @NotBlank
    private String username;  
    
    @NotBlank
    @Email
    private String email;  
    
    private String profileImageUrl;
    public UserProfileUpdateDto() {  
    }  
    
    public UserProfileUpdateDto(String username, String email, String profileImageUrl) {  
        this.username = username;  
        this.email = email;
        this.profileImageUrl = profileImageUrl;
    }  
    
    public String getUsername() {  
        return username;  
    }  
    
    public void setUsername(String username) {  
        this.username = username;  
    }  

    public String getEmail() {  
        return email;  
    }  
    
    public void setEmail(String email) {  
        this.email = email;  
    }  

    public String getProfileImageUrl() {  
        return profileImageUrl;  
    }  
    
    public void setProfileImageUrl(String profileImageUrl) {  
        this.profileImageUrl = profileImageUrl;  
    } 

}