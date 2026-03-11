package com.smartparking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartparking.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByUsername(String username);

}