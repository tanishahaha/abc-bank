package com.abc.bank.abc_bank.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.abc.bank.abc_bank.entity.Loan;
@Repository
public interface LoanRepository extends JpaRepository<Loan, Long>{
	List<Loan> findByAccount_AccNo(Long accNo);
	List<Loan> findByBranch_BranchId(Long branchId);

}
