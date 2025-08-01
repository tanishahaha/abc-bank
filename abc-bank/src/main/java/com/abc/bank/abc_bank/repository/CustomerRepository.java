package com.abc.bank.abc_bank.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.abc.bank.abc_bank.entity.Customer;
@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long>{

	@Query("SELECT c FROM Customer c WHERE c.account.branch.branchId = :branchId")
    List<Customer> findCustomersByBranchId(@Param("branchId") Long branchId);
}
