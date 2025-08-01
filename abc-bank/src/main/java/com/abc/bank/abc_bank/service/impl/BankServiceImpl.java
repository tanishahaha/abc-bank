package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Bank;
import com.abc.bank.abc_bank.repository.BankRepository;
import com.abc.bank.abc_bank.service.BankService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BankServiceImpl implements BankService {

    @Autowired
    private BankRepository repository;

    @Override
    public Bank createBank(Bank bank) {
        return repository.save(bank);
    }

    @Override
    public List<Bank> getAllBanks() {
        return repository.findAll();
    }

    @Override
    public Bank getBankById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Bank updateBank(Long id, Bank updatedBank) {
        Optional<Bank> optional = repository.findById(id);
        if (optional.isPresent()) {
            Bank existing = optional.get();
            existing.setBankName(updatedBank.getBankName());
            existing.setBranchName(updatedBank.getBranchName());
            return repository.save(existing);
        } else {
            return null;
        }
    }

    @Override
    public void deleteBank(Long id) {
        repository.deleteById(id);
    }
}
