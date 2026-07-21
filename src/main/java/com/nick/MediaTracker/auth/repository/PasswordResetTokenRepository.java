package com.nick.MediaTracker.auth.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional; 
import com.nick.MediaTracker.auth.model.PasswordResetToken;  

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long>{
    Optional<PasswordResetToken> findByToken(String token);
}
