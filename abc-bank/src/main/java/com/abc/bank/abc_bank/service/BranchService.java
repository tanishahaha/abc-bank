package com.abc.bank.abc_bank.service;

import com.abc.bank.abc_bank.entity.Branch;
import java.util.List;

public interface BranchService {
    Branch addBranch(Branch branch);
    List<Branch> getAllBranches();
    Branch getBranchById(Long id);
    Branch updateBranch(Long id, Branch branch);
    void deleteBranch(Long id);
}
