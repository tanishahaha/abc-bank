package com.abc.bank.abc_bank.controller;

import com.abc.bank.abc_bank.entity.Loan;
import com.abc.bank.abc_bank.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/loans")
public class LoanController {

    @Autowired
    private LoanService loanService;

    @PostMapping
    public Loan createLoan(@RequestBody Loan loan) {
        return loanService.addLoan(loan);
    }

    @GetMapping
    public List<Loan> getAllLoans() {
        return loanService.getAllLoans();
    }

    @GetMapping("/{id}")
    public Loan getLoanById(@PathVariable Long id) {
        return loanService.getLoanById(id);
    }

    @PutMapping("/{id}")
    public Loan updateLoan(@PathVariable Long id, @RequestBody Loan loan) {
        return loanService.updateLoan(id, loan);
    }
    
    @DeleteMapping("/{id}")
    public void deleteLoan(@PathVariable Long id) {
        loanService.deleteLoan(id);
    }
    
    @GetMapping("/account/{accNo}")
    public List<Loan> getLoansByAccountNumber(@PathVariable Long accNo) {
        return loanService.getLoansByAccountNumber(accNo);
    }

    @GetMapping("/branch/{branchId}")
    public List<Loan> getLoansByBranchId(@PathVariable Long branchId) {
        return loanService.getLoansByBranchId(branchId);
    }

    
}
