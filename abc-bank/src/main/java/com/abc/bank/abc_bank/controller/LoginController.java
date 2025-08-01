package com.abc.bank.abc_bank.controller;

import com.abc.bank.abc_bank.entity.Login;
import com.abc.bank.abc_bank.service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/logins")
public class LoginController {

    @Autowired
    private LoginService service;

    @PostMapping
    public Login create(@RequestBody Login login) {
        return service.createLogin(login);
    }

    @GetMapping
    public List<Login> getAll() {
        return service.getAllLogins();
    }

    @GetMapping("/{username}")
    public Login getByUsername(@PathVariable String username) {
        return service.getLoginByUsername(username);
    }

    @PutMapping("/{username}")
    public Login update(@PathVariable String username, @RequestBody Login login) {
        return service.updateLogin(username, login);
    }

    @DeleteMapping("/{username}")
    public void delete(@PathVariable String username) {
        service.deleteLogin(username);
    }

    @PostMapping("/validate")
    public Login validate(@RequestBody Login login) {
        return service.validateLogin(login.getUsername(), login.getPassword());
    }

}
