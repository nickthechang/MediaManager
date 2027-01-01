package com.nick.MediaTracker.user.repository;
import org.springframework.data.jpa.repository.JpaRepository;  
import java.util.Optional;  
import com.nick.MediaTracker.user.model.User;

public interface UserRepository extends JpaRepository<User, Long>{
    Optional<User> findByUsername(String username);  

    Optional<User> findByEmail(String email);
}