package com.nick.MediaTracker.auth.service;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;  
import org.springframework.stereotype.Service;  
import com.nick.MediaTracker.auth.model.*;
import com.nick.MediaTracker.auth.repository.*;
import com.nick.MediaTracker.notification.service.EmailService;
import com.nick.MediaTracker.security.jwt.JwtService;
import com.nick.MediaTracker.user.model.Role;
import com.nick.MediaTracker.user.model.User;
import com.nick.MediaTracker.user.repository.UserRepository;
import com.nick.MediaTracker.auth.dto.request.AuthRequestDto;
import com.nick.MediaTracker.auth.dto.request.ChangePasswordRequestDto;
import com.nick.MediaTracker.auth.dto.request.ForgotPasswordRequestDto;
import com.nick.MediaTracker.auth.dto.request.RegisterRequestDto;
import com.nick.MediaTracker.auth.dto.request.ResetPasswordRequestDto;
import com.nick.MediaTracker.auth.exception.InvalidPasswordException;
import com.nick.MediaTracker.auth.exception.InvalidPasswordResetTokenException;
import com.nick.MediaTracker.auth.exception.UserAlreadyExistsException;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthService {
    private final UserRepository userRepository;  
    private final PasswordEncoder passwordEncoder;  
    private final JwtService jwtService;  
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final EmailService emailService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService, PasswordResetTokenRepository passwordResetTokenRepository, EmailService emailService) {  
        this.userRepository = userRepository;  
        this.passwordEncoder = passwordEncoder;  
        this.jwtService = jwtService;  
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.emailService = emailService;
    }  

    public void register(RegisterRequestDto request) {  
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {  
            throw new UserAlreadyExistsException("Username already exists");  
        }  
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {  
            throw new UserAlreadyExistsException("Email already exists");  
        }  
        User user = new User();  
        user.setUsername(request.getUsername());  
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setRole(Role.USER);  
        
        userRepository.save(user);  
    }  
    
    public String login(AuthRequestDto request) {  
        return userRepository.findByUsername(request.getUsername())  
            .filter(user -> passwordEncoder.matches(request.getPassword(), user.getPassword()))  
            .map(user -> jwtService.generateToken(user.getUsername()))  
            .orElse(null);  
    }  

    public void changePassword(ChangePasswordRequestDto request){
        String username = SecurityContextHolder.getContext()
            .getAuthentication()
            .getName();

        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found"));

        if(!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())){
            throw new InvalidPasswordException("Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    public void forgotPassword(ForgotPasswordRequestDto request){
        User user = userRepository.findByEmail(request.getEmail())
            .orElse(null);
        if(user == null){
            return;
        }

        PasswordResetToken resetToken= new PasswordResetToken();
        resetToken.setToken(UUID.randomUUID().toString());
        resetToken.setUser(user);
        resetToken.setExpiryDate(LocalDateTime.now().plusMinutes(30));
        resetToken.setUsed(false);

        passwordResetTokenRepository.save(resetToken);
        String resetLink = "http://localhost:4200/reset-password?token=" + resetToken.getToken();
        System.out.println("Password reset link: " + resetLink);
        //emailService.sendPasswordResetEmail(user.getEmail(), resetLink);
    }

    public void resetPassword(ResetPasswordRequestDto request){
        PasswordResetToken resetToken = passwordResetTokenRepository.findByToken(request.getToken())
            .orElseThrow(() -> new InvalidPasswordResetTokenException("Invalid reset token"));
        
        if(resetToken.getUsed()){
            throw new InvalidPasswordResetTokenException("Reset token has already been used");
        }

        if(LocalDateTime.now().isAfter(resetToken.getExpiryDate())){
            throw new InvalidPasswordResetTokenException("Reset token has expired");
        }

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));

        resetToken.setUsed(true);

        userRepository.save(user);
        passwordResetTokenRepository.save(resetToken);
    }
}



  