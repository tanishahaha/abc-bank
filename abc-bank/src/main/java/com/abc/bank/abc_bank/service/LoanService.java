package com.abc.bank.abc_bank.service;
import com.abc.bank.abc_bank.entity.Loan;
import java.util.List;

public interface LoanService {
    Loan addLoan(Loan loan);
    List<Loan> getAllLoans();
    Loan getLoanById(Long id);
    Loan updateLoan(Long id, Loan loan);
    void deleteLoan(Long id);
    List<Loan> getLoansByAccountNumber(Long accNo);
    List<Loan> getLoansByBranchId(Long branchId);

}