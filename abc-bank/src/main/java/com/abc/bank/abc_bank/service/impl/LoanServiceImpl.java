package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Loan;
import com.abc.bank.abc_bank.repository.LoanRepository;
import com.abc.bank.abc_bank.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LoanServiceImpl implements LoanService {

	@Autowired
	private LoanRepository loanRepository;

	@Override
	public Loan addLoan(Loan loan) {
		return loanRepository.save(loan);
	}

	@Override
	public List<Loan> getAllLoans() {
		return loanRepository.findAll();
	}

	@Override
	public Loan getLoanById(Long id) {
		Optional<Loan> optional = loanRepository.findById(id);
		return optional.orElse(null);
	}

	@Override
	public Loan updateLoan(Long id, Loan updatedLoan) {
		Optional<Loan> optional = loanRepository.findById(id);
		if (optional.isPresent()) {
			Loan existing = optional.get();
			existing.setLoanAmount(updatedLoan.getLoanAmount());
			existing.setInterestRate(updatedLoan.getInterestRate());
			existing.setDuration(updatedLoan.getDuration());
			existing.setLoanType(updatedLoan.getLoanType());
			existing.setStatus(updatedLoan.getStatus());
			// Check and update Branch
			if (updatedLoan.getBranch() != null && updatedLoan.getBranch().getBranchId() != null) {
				existing.setBranch(updatedLoan.getBranch());
			}
			// Check and update Account
			if (updatedLoan.getAccount() != null && updatedLoan.getAccount().getAccNo() != null) {
				existing.setAccount(updatedLoan.getAccount());
			}
			// Check and update Customer
			if (updatedLoan.getCustomer() != null && updatedLoan.getCustomer().getCustomerId() != null) {
				existing.setCustomer(updatedLoan.getCustomer());
			}
			return loanRepository.save(existing);
		} else {
			return null;
		}
	}

	@Override
	public void deleteLoan(Long id) {
		loanRepository.deleteById(id);
	}
	
	@Override
	public List<Loan> getLoansByBranchId(Long branchId) {
	    return loanRepository.findByBranch_BranchId(branchId);
	}

	
	@Override
	public List<Loan> getLoansByAccountNumber(Long accNo) {
	    return loanRepository.findByAccount_AccNo(accNo);
	}

}
