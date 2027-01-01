package com.nick.MediaTracker.auth.dto.request;
import jakarta.validation.constraints.NotBlank;  

public class ChangePasswordRequestDto{
    @NotBlank(message = "Current Password is required")  
    private String currentPassword;  
    
    @NotBlank(message = "New Password is required")  
    private String newPassword;  

    public ChangePasswordRequestDto() {  
    }  
    
    public ChangePasswordRequestDto(String currentPassword, String newPassword) {  
        this.currentPassword = currentPassword;  
        this.newPassword = newPassword;  
    } 

    public String getCurrentPassword() {  
        return currentPassword;  
    }  
    
    public void setCurrentPassword(String currentPassword) {  
        this.currentPassword = currentPassword;  
    }  

    public String getNewPassword() {  
        return newPassword;  
    }  
    
    public void setNewPassword(String newPassword) {  
        this.newPassword = newPassword;  
    }  
}