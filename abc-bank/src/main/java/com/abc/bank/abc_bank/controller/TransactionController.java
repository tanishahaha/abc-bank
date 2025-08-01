package com.abc.bank.abc_bank.controller;

import com.abc.bank.abc_bank.entity.Transaction;
import com.abc.bank.abc_bank.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping
    public Transaction createTransaction(@RequestBody Transaction transaction) {
        return transactionService.createTransaction(transaction);
    }

    @GetMapping
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @GetMapping("/{id}")
    public Transaction getTransactionById(@PathVariable Long id) {
        return transactionService.getTransactionById(id);
    }

    @GetMapping("/account/{accNo}")
    public List<Transaction> getTransactionsByAccount(@PathVariable Long accNo) {
        return transactionService.getTransactionsByAccountNumber(accNo);
    }
    
    @GetMapping("/branch/{branchId}")
    public List<Transaction> getTransactionsByBranch(@PathVariable Long branchId) {
        return transactionService.getTransactionsByBranchId(branchId);
    }


    @PostMapping("/deposit")
    public ResponseEntity<Transaction> deposit(
            @RequestParam Long accNo,
            @RequestParam Long branchId,
            @RequestParam double amount) {
        Transaction transaction = transactionService.deposit(accNo, branchId, amount);
        return ResponseEntity.ok(transaction);
    }

    @PostMapping("/withdraw")
    public ResponseEntity<Transaction> withdraw(
            @RequestParam Long accNo,
            @RequestParam Long branchId,
            @RequestParam double amount) {
        Transaction transaction = transactionService.withdraw(accNo, branchId, amount);
        return ResponseEntity.ok(transaction);
    }
    
    @PostMapping("/overdraft")
    public ResponseEntity<Transaction> performOverdraftTransaction(
            @RequestParam Long accNo,
            @RequestParam double amount) {
        Transaction transaction = transactionService.performOverdraft(accNo, amount);
        return ResponseEntity.ok(transaction);
    }
    
    @PostMapping("/transfer")
    public ResponseEntity<Transaction> transfer(
            @RequestParam Long fromAccNo,
            @RequestParam Long toAccNo,
            @RequestParam double amount) {
        Transaction transaction = transactionService.transfer(fromAccNo, toAccNo, amount);
        return ResponseEntity.ok(transaction);
    } 
}
