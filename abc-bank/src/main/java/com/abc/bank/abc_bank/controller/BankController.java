package com.abc.bank.abc_bank.controller;

import com.abc.bank.abc_bank.entity.Bank;
import com.abc.bank.abc_bank.service.BankService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/banks")
public class BankController {

    @Autowired
    private BankService service;

    @PostMapping
    public Bank create(@RequestBody Bank bank) {
        return service.createBank(bank);
    }

    @GetMapping
    public List<Bank> getAll() {
        return service.getAllBanks();
    }

    @GetMapping("/{id}")
    public Bank getById(@PathVariable Long id) {
        return service.getBankById(id);
    }

    @PutMapping("/{id}")
    public Bank update(@PathVariable Long id, @RequestBody Bank bank) {
        return service.updateBank(id, bank);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteBank(id);
    }
}
