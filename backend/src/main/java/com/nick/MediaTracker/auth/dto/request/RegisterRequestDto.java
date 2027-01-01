package com.nick.MediaTracker.auth.dto.request;
import jakarta.validation.constraints.NotBlank;  
import jakarta.validation.constraints.Email;

public class RegisterRequestDto {
    @NotBlank(message = "Username is required")  
    private String username;  
    
    @NotBlank(message = "Password is required")  
    private String password;  

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;
    
    public RegisterRequestDto() {  
    }  
    
    public RegisterRequestDto(String username, String password, String email) {  
        this.username = username;  
        this.password = password;  
        this.email = email;
    }  
    
    public String getUsername() {  
        return username;  
    }  
    
    public void setUsername(String username) {  
        this.username = username;  
    }  
    
    public String getPassword() {  
        return password;  
    }  
    
    public void setPassword(String password) {  
        this.password = password;  
    }  

    public String getEmail() {  
        return email;  
    }  
    
    public void setEmail(String email) {  
        this.email = email;  
    }  
}
