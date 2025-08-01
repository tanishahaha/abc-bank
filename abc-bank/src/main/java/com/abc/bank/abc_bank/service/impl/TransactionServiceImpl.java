package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Account;
import com.abc.bank.abc_bank.entity.Branch;
import com.abc.bank.abc_bank.entity.Transaction;
import com.abc.bank.abc_bank.repository.AccountRepository;
import com.abc.bank.abc_bank.repository.BranchRepository;
import com.abc.bank.abc_bank.repository.TransactionRepository;
import com.abc.bank.abc_bank.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class TransactionServiceImpl implements TransactionService {

	@Autowired
	private TransactionRepository transactionRepository;

	@Autowired
	private AccountRepository accountRepository;

	@Autowired
	private BranchRepository branchRepository;

	@Override
	public Transaction createTransaction(Transaction transaction) {
		transaction.setTransactionDate(LocalDate.now());
		return transactionRepository.save(transaction);
	}

	@Override
	public List<Transaction> getAllTransactions() {
		return transactionRepository.findAll();
	}

	@Override
	public Transaction getTransactionById(Long id) {
		return transactionRepository.findById(id).orElse(null);
	}

	@Override
	public Transaction deposit(Long accNo, Long branchId, double amount) {
		Account account = accountRepository.findById(accNo)
				.orElseThrow(() -> new RuntimeException("Account not found"));
		Branch branch = branchRepository.findById(branchId).orElseThrow(() -> new RuntimeException("Branch not found"));

		// 🟢 Add to account balance
		double newBalance = account.getBalance() + amount;
		account.setBalance(newBalance);
		accountRepository.save(account); // 🟢 Save updated balance

		Transaction transaction = new Transaction();
		transaction.setAccount(account);
		transaction.setBranch(branch);
		transaction.setTransactionType("Deposit");
		transaction.setTransactionAmount(amount);
		transaction.setTypeDeposit(amount);
		transaction.setTransactionDate(LocalDate.now());

		return transactionRepository.save(transaction);
	}

	@Override
	public Transaction withdraw(Long accNo, Long branchId, double amount) {
		Account account = accountRepository.findById(accNo)
				.orElseThrow(() -> new RuntimeException("Account not found"));
		Branch branch = branchRepository.findById(branchId).orElseThrow(() -> new RuntimeException("Branch not found"));

		// 🔴 Validate balance
		if (account.getBalance() < amount) {
			throw new RuntimeException("Insufficient funds");
		}

		// 🔵 Subtract from account balance
		double newBalance = account.getBalance() - amount;
		account.setBalance(newBalance);
		accountRepository.save(account); // 🟢 Save updated balance

		Transaction transaction = new Transaction();
		transaction.setAccount(account);
		transaction.setBranch(branch);
		transaction.setTransactionType("Withdrawal");
		transaction.setTransactionAmount(amount);
		transaction.setTypeWithdrawal(amount);
		transaction.setTransactionDate(LocalDate.now());

		return transactionRepository.save(transaction);
	}

	@Override
	public List<Transaction> getTransactionsByAccountNumber(Long accNo) {
		return transactionRepository.findByAccount_AccNo(accNo);
	}

	@Override
	public Transaction performOverdraft(Long accNo, double amount) {
		Account account = accountRepository.findById(accNo)
				.orElseThrow(() -> new RuntimeException("Account not found"));
		// Check if sufficient overdraft is available
		if (account.getOverdraftTotal() < amount) {
			throw new RuntimeException("Insufficient overdraft balance");
		}
		// Update overdraft and balance
		account.setOverdraftTotal(account.getOverdraftTotal() - amount);
		account.setOverdraftUsed(account.getOverdraftUsed() + amount);
		account.setBalance(account.getBalance() + amount);
		accountRepository.save(account);
		// Create transaction
		Transaction transaction = new Transaction();
		transaction.setTransactionAmount(amount);
		transaction.setTransactionType("Overdraft");
		transaction.setTransactionDate(LocalDate.now());
		transaction.setTypeDeposit(amount); // Since balance is credited
		transaction.setAccount(account);
		transaction.setBranch(account.getBranch());
		return transactionRepository.save(transaction);
	} // impl
	
	@Override
	public List<Transaction> getTransactionsByBranchId(Long branchId) {
	    return transactionRepository.findByBranch_BranchId(branchId);
	}
	
	@Override
	public Transaction transfer(Long fromAccNo, Long toAccNo, double amount) {
	    if (fromAccNo.equals(toAccNo)) {
	        throw new RuntimeException("Cannot transfer to the same account");
	    }
	    Account sender = accountRepository.findById(fromAccNo)
	            .orElseThrow(() -> new RuntimeException("Sender account not found"));
	    Account receiver = accountRepository.findById(toAccNo)
	            .orElseThrow(() -> new RuntimeException("Receiver account not found"));
	    if (sender.getBalance() < amount) {
	        throw new RuntimeException("Insufficient funds in sender's account");
	    }
	    // Deduct from sender
	    sender.setBalance(sender.getBalance() - amount);
	    // Credit to receiver
	    receiver.setBalance(receiver.getBalance() + amount);
	    // Save updated accounts
	    accountRepository.save(sender);
	    accountRepository.save(receiver);
	    // Create transaction for sender (debit)
	    Transaction debitTransaction = new Transaction();
	    debitTransaction.setAccount(sender);
	    debitTransaction.setBranch(sender.getBranch());
	    debitTransaction.setTransactionType("Transfer Sent");
	    debitTransaction.setTransactionAmount(amount);
	    debitTransaction.setTypeWithdrawal(amount);
	    debitTransaction.setTransactionDate(LocalDate.now());
	    transactionRepository.save(debitTransaction);
	    // Create transaction for receiver (credit)
	    Transaction creditTransaction = new Transaction();
	    creditTransaction.setAccount(receiver);
	    creditTransaction.setBranch(receiver.getBranch());
	    creditTransaction.setTransactionType("Transfer Received");
	    creditTransaction.setTransactionAmount(amount);
	    creditTransaction.setTypeDeposit(amount);
	    creditTransaction.setTransactionDate(LocalDate.now());
	    transactionRepository.save(creditTransaction);
	    return debitTransaction; // Or return both if needed
	} //impl

}