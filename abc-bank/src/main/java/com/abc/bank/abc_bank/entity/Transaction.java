package com.abc.bank.abc_bank.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "transaction") 
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long transactionId;

    private String transactionType; // "Deposit" or "Withdrawal"
    private LocalDate transactionDate;
    private double transactionAmount;

    private Double typeWithdrawal;
    private Double typeDeposit;

    @ManyToOne
    @JoinColumn(name = "acc_no")
    @JsonBackReference(value = "account-transaction")
    private Account account;

    @ManyToOne
    @JoinColumn(name = "branch_id")
    @JsonBackReference(value = "branch-transaction")
    private Branch branch;

    // Getters and Setters
    public Long getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(Long transactionId) {
        this.transactionId = transactionId;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public LocalDate getTransactionDate() {
        return transactionDate;
    }

    public void setTransactionDate(LocalDate transactionDate) {
        this.transactionDate = transactionDate;
    }

    public double getTransactionAmount() {
        return transactionAmount;
    }

    public void setTransactionAmount(double transactionAmount) {
        this.transactionAmount = transactionAmount;
    }

    public Double getTypeWithdrawal() {
        return typeWithdrawal;
    }

    public void setTypeWithdrawal(Double typeWithdrawal) {
        this.typeWithdrawal = typeWithdrawal;
    }

    public Double getTypeDeposit() {
        return typeDeposit;
    }

    public void setTypeDeposit(Double typeDeposit) {
        this.typeDeposit = typeDeposit;
    }

    public Account getAccount() {
        return account;
    }

    public void setAccount(Account account) {
        this.account = account;
    }

    public Branch getBranch() {
        return branch;
    }

    public void setBranch(Branch branch) {
        this.branch = branch;
    }
}
