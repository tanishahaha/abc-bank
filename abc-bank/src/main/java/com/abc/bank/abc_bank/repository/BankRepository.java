package com.abc.bank.abc_bank.repository;

import com.abc.bank.abc_bank.entity.Bank;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BankRepository extends JpaRepository<Bank, Long> {
}
