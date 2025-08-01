
package com.abc.bank.abc_bank.controller;

import com.abc.bank.abc_bank.entity.Branch;
import com.abc.bank.abc_bank.service.BranchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/branches")
public class BranchController {

	@Autowired
	private BranchService branchService;

	@PostMapping
	public Branch addBranch(@RequestBody Branch branch) {
		return branchService.addBranch(branch);
	}

	@GetMapping
	public List<Branch> getAllBranches() {
		return branchService.getAllBranches();
	}

	@GetMapping("/{id}")
	public Branch getBranchById(@PathVariable Long id) {
		return branchService.getBranchById(id);
	}

	@PutMapping("/{id}")
	public Branch updateBranch(@PathVariable Long id, @RequestBody Branch branch) {
		return branchService.updateBranch(id, branch);
	}

	@DeleteMapping("/{id}")
	public void deleteBranch(@PathVariable Long id) {
		branchService.deleteBranch(id);
	}
}
