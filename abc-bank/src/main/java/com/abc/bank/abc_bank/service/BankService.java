package com.abc.bank.abc_bank.service;

import com.abc.bank.abc_bank.entity.Bank;
import java.util.List;

public interface BankService {
    Bank createBank(Bank bank);
    List<Bank> getAllBanks();
    Bank getBankById(Long id);
    Bank updateBank(Long id, Bank bank);
    void deleteBank(Long id);
}
