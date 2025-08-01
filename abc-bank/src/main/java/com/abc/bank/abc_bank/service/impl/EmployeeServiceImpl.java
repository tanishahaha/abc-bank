package com.abc.bank.abc_bank.service.impl;

import com.abc.bank.abc_bank.entity.Branch;
import com.abc.bank.abc_bank.entity.Employee;
import com.abc.bank.abc_bank.repository.BranchRepository;
import com.abc.bank.abc_bank.repository.EmployeeRepository;
import com.abc.bank.abc_bank.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository repo;
    
    @Autowired
    private BranchRepository branchRepository; 

    @Override
    public Employee addEmployee(Employee employee) {
        if (employee.getBranch() != null && employee.getBranch().getBranchId() != null) {
            Long branchId = employee.getBranch().getBranchId();
            Branch branch = branchRepository.findById(branchId).orElse(null);
            if (branch != null) {
                employee.setBranch(branch); // Set the managed entity
            } else {
                throw new RuntimeException("Invalid branch ID: " + branchId);
            }
        }
        return repo.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return repo.findAll();
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public Employee updateEmployee(Long id, Employee updated) {
        Employee existing = repo.findById(id).orElse(null);
        if (existing != null) {
            existing.setName(updated.getName());
            existing.setSal(updated.getSal());
            existing.setBranch(updated.getBranch());
            existing.setRole(updated.getRole());
            return repo.save(existing);
        }
        return null;
    }

    @Override
    public void deleteEmployee(Long id) {
        repo.deleteById(id);
    }
}
