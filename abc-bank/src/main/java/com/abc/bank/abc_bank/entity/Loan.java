package com.abc.bank.abc_bank.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.*;

@Entity
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long loanId;

    private double loanAmount;
    private double interestRate;
    private int duration;
    private String loanType;
    private String status;

    @ManyToOne
    @JoinColumn(name = "branch_id")
    @JsonBackReference(value = "branch-loan")
    private Branch branch;

    @ManyToOne
    @JoinColumn(name = "acc_no")
    @JsonBackReference(value = "account-loan")
    private Account account;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    @JsonBackReference
    private Customer customer;

	public Long getLoanId() {
		return loanId;
	}

	public void setLoanId(Long loanId) {
		this.loanId = loanId;
	}

	public double getLoanAmount() {
		return loanAmount;
	}

	public void setLoanAmount(double loanAmount) {
		this.loanAmount = loanAmount;
	}

	public double getInterestRate() {
		return interestRate;
	}

	public void setInterestRate(double interestRate) {
		this.interestRate = interestRate;
	}

	public int getDuration() {
		return duration;
	}

	public void setDuration(int duration) {
		this.duration = duration;
	}

	public String getLoanType() {
		return loanType;
	}

	public void setLoanType(String loanType) {
		this.loanType = loanType;
	}

	public Branch getBranch() {
		return branch;
	}

	public void setBranch(Branch branch) {
		this.branch = branch;
	}

	public Account getAccount() {
		return account;
	}

	public void setAccount(Account account) {
		this.account = account;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
	}

	public String getStatus() {
	    return status;
	}

	public void setStatus(String status) {
	    this.status = status;
	}
	
	@Transient
	public Long getAccNo() {
	    return account != null ? account.getAccNo() : null;
	}
	
	@Transient
	public Long getBranchId() {
	    return branch != null ? branch.getBranchId() : null;
	}
	
	@Transient
	public Long getCustomerId() {
	    return customer != null ? customer.getCustomerId() : null;
	}
    // Getters and Setters
    
}
