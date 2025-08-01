package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Account;
import com.abc.bank.abc_bank.repository.AccountRepository;
import com.abc.bank.abc_bank.service.AccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AccountServiceImpl implements AccountService {

    @Autowired
    private AccountRepository accountRepository;

    @Override
    public Account createAccount(Account account) {
        return accountRepository.save(account);
    }

    @Override
    public List<Account> getAllAccounts() {
        return accountRepository.findAll();
    }

    @Override
    public Account getAccountById(Long id) {
        Optional<Account> optional = accountRepository.findById(id);
        return optional.orElse(null);
    }

    @Override
    public Account updateAccount(Long id, Account updatedAccount) {
        Optional<Account> optional = accountRepository.findById(id);
        if (optional.isPresent()) {
            Account existing = optional.get();
            existing.setAccType(updatedAccount.getAccType());
            existing.setBalance(updatedAccount.getBalance());
            existing.setOverdraftTotal(updatedAccount.getOverdraftTotal());
            existing.setOverdraftUsed(updatedAccount.getOverdraftUsed());
            existing.setCreditLimit(updatedAccount.getCreditLimit());
            existing.setBranch(updatedAccount.getBranch());
            existing.setCustomers(updatedAccount.getCustomers());
            existing.setLoans(updatedAccount.getLoans());
            existing.setTransactions(updatedAccount.getTransactions());
            return accountRepository.save(existing);
        } else {
            return null;
        }
    }

    @Override
    public void deleteAccount(Long id) {
        accountRepository.deleteById(id);
    }
    @Override
    public List<Account> getAccountsByCustomerId(Long customerId) {
        return accountRepository.findAccountsByCustomerId(customerId);
    }

}
