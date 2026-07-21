package com.nick.MediaTracker.auth.model;

import java.time.LocalDateTime;

import com.nick.MediaTracker.user.model.User;

import jakarta.persistence.*;  

@Entity
public class PasswordResetToken {
    @Id  
    @GeneratedValue(strategy = GenerationType.IDENTITY)  
    private Long id;  
    
    @Column(nullable = false, unique = true)
    private String token;
    
    @ManyToOne
    private User user;

    private LocalDateTime expiryDate;

    private boolean used;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }

    public PasswordResetToken(){
    }

    public PasswordResetToken(Long id, String token, User user, LocalDateTime expiryDate, boolean used){
        this.id = id;
        this.token = token;
        this.user = user;
        this.expiryDate = expiryDate;
        this.used = used;
    }

    public Long getId() {  
        return id;  
    }  

    public String getToken(){
        return token;
    }

    public void setToken(String token){
        this.token = token;
    }

    public User getUser(){
        return user;
    }

    public void setUser(User user){
        this.user = user;
    }

    public LocalDateTime getExpiryDate(){
        return expiryDate;
    }

    public void setExpiryDate(LocalDateTime expiryDate){
        this.expiryDate = expiryDate;
    }
    
    public boolean getUsed(){
        return used;
    }

    public void setUsed(boolean used){
        this.used = used;
    }

    public LocalDateTime getCreatedAt(){
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt){
        this.createdAt = createdAt;
    }


    
}
