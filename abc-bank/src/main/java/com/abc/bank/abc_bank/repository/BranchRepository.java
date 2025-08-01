package com.abc.bank.abc_bank.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.abc.bank.abc_bank.entity.Branch;

@Repository
public interface BranchRepository extends JpaRepository<Branch, Long>{

}
