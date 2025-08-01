package com.abc.bank.abc_bank.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.*;

@Entity
@Table(name = "login") 
public class Login {

    @Id
    private String username; // Primary key

    private String password;

    private String role; // Allowed: ADMIN, EMPLOYEE, USER

    @OneToOne
    @JoinColumn(name = "employees_id", referencedColumnName = "employeesId", nullable = true)
    @JsonManagedReference(value = "employee-login")
    private Employee employee;

    @OneToOne
    @JoinColumn(name = "customer_id", referencedColumnName = "customerId", nullable = true)
    @JsonManagedReference(value = "customer-login")
    private Customer customer;
    
    // Getters and Setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
    
    public Employee getEmployee() {
        return employee;
    }

    public void setEmployee(Employee employee) {
        this.employee = employee;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

}
