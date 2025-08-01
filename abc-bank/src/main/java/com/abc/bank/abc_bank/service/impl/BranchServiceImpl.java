package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Branch;
import com.abc.bank.abc_bank.repository.BranchRepository;
import com.abc.bank.abc_bank.service.BranchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BranchServiceImpl implements BranchService {

    @Autowired
    private BranchRepository branchRepository;

    @Override
    public Branch addBranch(Branch branch) {
        return branchRepository.save(branch);
    }

    @Override
    public List<Branch> getAllBranches() {
        return branchRepository.findAll();
    }

    @Override
    public Branch getBranchById(Long id) {
        Optional<Branch> optional = branchRepository.findById(id);
        return optional.orElse(null);
    }

    @Override
    public Branch updateBranch(Long id, Branch updatedBranch) {
        Optional<Branch> optional = branchRepository.findById(id);
        if (optional.isPresent()) {
            Branch existing = optional.get();
            existing.setBank(updatedBranch.getBank());
            existing.setBranchName(updatedBranch.getBranchName());
            existing.setBranchLoc(updatedBranch.getBranchLoc());
            existing.setBranchId(updatedBranch.getBranchId());
            return branchRepository.save(existing);
        } else {
            return null;
        }
    }

    @Override
    public void deleteBranch(Long id) {
        branchRepository.deleteById(id);
    }
}
