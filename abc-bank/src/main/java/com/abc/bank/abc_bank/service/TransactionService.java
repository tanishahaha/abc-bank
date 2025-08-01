package com.abc.bank.abc_bank.service;

import com.abc.bank.abc_bank.entity.Transaction;

import java.util.List;

public interface TransactionService {
    Transaction createTransaction(Transaction transaction);
    List<Transaction> getAllTransactions();
    Transaction getTransactionById(Long id);
    Transaction deposit(Long accNo, Long branchId, double amount);
    Transaction withdraw(Long accNo, Long branchId, double amount);
    List<Transaction> getTransactionsByAccountNumber(Long accNo);
	Transaction performOverdraft(Long accNo, double amount);
	List<Transaction> getTransactionsByBranchId(Long branchId);
	Transaction transfer(Long fromAccNo, Long toAccNo, double amount);

}
