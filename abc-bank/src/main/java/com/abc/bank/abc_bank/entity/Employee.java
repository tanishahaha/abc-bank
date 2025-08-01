package com.abc.bank.abc_bank.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.*;

@Entity
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long employeesId;

    private String name;
    private String role;
    
    private double sal;
    

    @ManyToOne
    @JoinColumn(name = "branch_id")
    @JsonBackReference(value = "branch-employee")
    private Branch branch;

    @OneToOne(mappedBy = "employee")
    @JsonBackReference(value = "employee-login")
    private Login login;
    
	public Long getEmployeesId() {
		return employeesId;
	}

	public void setEmployeesId(Long employeesId) {
		this.employeesId = employeesId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getRole() {
		return role;
	}

	public void setRole(String role) {
		this.role = role;
	}

	public Branch getBranch() {
		return branch;
	}

	public void setBranch(Branch branch) {
		this.branch = branch;
	}

	public double getSal() {
		return sal;
	}

	public void setSal(double sal) {
		this.sal = sal;
	}
	
	@Transient
	public Long getBranchId() {
	    return branch != null ? branch.getBranchId() : null;
	}


    
}
