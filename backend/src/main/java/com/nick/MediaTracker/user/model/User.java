package com.nick.MediaTracker.user.model;  

import java.time.LocalDateTime;

import jakarta.persistence.*;  
  
@Entity  
@Table(name = "users")  
public class User {  
    @Id  
    @GeneratedValue(strategy = GenerationType.IDENTITY)  
    private Long id;  
    
    @Column(unique = true, nullable = false)  
    private String username;  

    @Column(nullable = false)  
    private String password;  

    @Column(unique = true, nullable = false)  
    private String email;  
    
    @Enumerated(EnumType.STRING)  
    @Column(nullable = false)  
    private Role role;  

    private String profileImageUrl;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }

    public User() {  
    }  
    
    public User(Long id, String username, String password, String email, Role role, String profileImageUrl, LocalDateTime createdAt) {  
        this.id = id;  
        this.username = username;  
        this.password = password;  
        this.email = email;
        this.role = role;
        this.profileImageUrl = profileImageUrl;
        this.createdAt = createdAt;
    }  
    
    public Long getId() {  
        return id;  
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

    public Role getRole(){
        return role;
    }

    public void setRole(Role role){
        this.role = role;
    }

    public String getProfileImageUrl() {  
        return profileImageUrl;  
    }  
    
    public void setProfileImageUrl(String profileImageUrl) {  
        this.profileImageUrl = profileImageUrl;  
    } 
    
    public LocalDateTime getCreatedAt(){
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt){
        this.createdAt = createdAt;
    }
}  
