package com.abc.bank.abc_bank.entity;

import jakarta.persistence.*;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
public class Account {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long accNo;


    private String accType;
    private double balance;
    private double overdraftTotal;
    private double overdraftUsed;
    private double creditLimit;

    @ManyToOne
    @JoinColumn(name = "branch_id")
    @JsonBackReference(value = "branch-account")
    private Branch branch;

    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL)
    @JsonManagedReference(value = "account-customer")
    private List<Customer> customers;

    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL)
    @JsonManagedReference(value = "account-loan")
    private List<Loan> loans;

    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL)
    @JsonManagedReference(value = "account-transaction")
    private List<Transaction> transactions;

	public Long getAccNo() {
		return accNo;
	}

	public void setAccNo(Long accNo) {
		this.accNo = accNo;
	}

	public String getAccType() {
		return accType;
	}

	public void setAccType(String accType) {
		this.accType = accType;
	}

	public double getBalance() {
		return balance;
	}

	public void setBalance(double balance) {
		this.balance = balance;
	}

	public double getOverdraftTotal() {
		return overdraftTotal;
	}

	public void setOverdraftTotal(double overdraftTotal) {
		this.overdraftTotal = overdraftTotal;
	}

	public double getOverdraftUsed() {
		return overdraftUsed;
	}

	public void setOverdraftUsed(double overdraftUsed) {
		this.overdraftUsed = overdraftUsed;
	}

	public double getCreditLimit() {
		return creditLimit;
	}

	public void setCreditLimit(double creditLimit) {
		this.creditLimit = creditLimit;
	}

	public Branch getBranch() {
		return branch;
	}

	public void setBranch(Branch branch) {
		this.branch = branch;
	}

	public List<Customer> getCustomers() {
		return customers;
	}

	public void setCustomers(List<Customer> customers) {
		this.customers = customers;
	}

	public List<Loan> getLoans() {
		return loans;
	}

	public void setLoans(List<Loan> loans) {
		this.loans = loans;
	}

	public List<Transaction> getTransactions() {
		return transactions;
	}

	public void setTransactions(List<Transaction> transactions) {
		this.transactions = transactions;
	}
	
	@Transient
	public Long getBranchId() {
	    return branch != null ? branch.getBranchId() : null;
	}

    // Getters and Setters
    
}
