package com.abc.bank.abc_bank.service;

import com.abc.bank.abc_bank.entity.Account;
import java.util.List;

public interface AccountService {
    Account createAccount(Account account);
    List<Account> getAllAccounts();
    Account getAccountById(Long id);
    Account updateAccount(Long id, Account account);
    void deleteAccount(Long id);
    List<Account> getAccountsByCustomerId(Long customerId);

}
