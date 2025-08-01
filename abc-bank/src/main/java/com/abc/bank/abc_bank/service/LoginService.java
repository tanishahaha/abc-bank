package com.abc.bank.abc_bank.service;
import com.abc.bank.abc_bank.entity.Login;
import java.util.List;

public interface LoginService {
    Login createLogin(Login login);
    List<Login> getAllLogins();
    Login getLoginByUsername(String username);
    Login updateLogin(String username, Login login);
    void deleteLogin(String username);
    Login validateLogin(String username, String password);
}
