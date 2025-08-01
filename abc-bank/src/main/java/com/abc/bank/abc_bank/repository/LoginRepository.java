package com.abc.bank.abc_bank.repository;

import com.abc.bank.abc_bank.entity.Login;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoginRepository extends JpaRepository<Login, String> {
    Login findByUsernameAndPassword(String username, String password);

}
