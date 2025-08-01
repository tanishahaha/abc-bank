package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Login;
import com.abc.bank.abc_bank.repository.LoginRepository;
import com.abc.bank.abc_bank.service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LoginServiceImpl implements LoginService {

    @Autowired
    private LoginRepository repository;

    @Override
    public Login createLogin(Login login) {
        return repository.save(login);
    }

    @Override
    public List<Login> getAllLogins() {
        return repository.findAll();
    }

    @Override
    public Login getLoginByUsername(String username) {
        return repository.findById(username).orElse(null);
    }

    @Override
    public Login updateLogin(String username, Login updatedLogin) {
        Optional<Login> optional = repository.findById(username);
        if (optional.isPresent()) {
            Login existing = optional.get();
            existing.setPassword(updatedLogin.getPassword());
            existing.setRole(updatedLogin.getRole());
            return repository.save(existing);
        } else {
            return null;
        }
    }

    @Override
    public void deleteLogin(String username) {
        repository.deleteById(username);
    }

    @Override
    public Login validateLogin(String username, String password) {
        return repository.findByUsernameAndPassword(username, password);
    }
}
