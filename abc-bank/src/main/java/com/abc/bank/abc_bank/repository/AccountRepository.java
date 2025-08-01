package com.abc.bank.abc_bank.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.abc.bank.abc_bank.entity.Account;
@Repository
public interface AccountRepository extends JpaRepository<Account, Long>{

    @Query("SELECT a FROM Account a JOIN a.customers c WHERE c.customerId = :customerId")
    List<Account> findAccountsByCustomerId(@Param("customerId") Long customerId);
	
    
	
}
