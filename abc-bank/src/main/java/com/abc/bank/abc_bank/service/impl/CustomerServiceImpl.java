package com.abc.bank.abc_bank.service.impl;
import com.abc.bank.abc_bank.entity.Account;
import com.abc.bank.abc_bank.entity.Customer;
import com.abc.bank.abc_bank.repository.AccountRepository;
import com.abc.bank.abc_bank.repository.CustomerRepository;
import com.abc.bank.abc_bank.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private CustomerRepository repo;

    @Autowired
    private AccountRepository accountRepository;

    @Override
    public Customer addCustomer(Customer customer) {
        if (customer.getAccount() != null && customer.getAccount().getAccNo() != null) {
            Long accNo = customer.getAccount().getAccNo();
            Account managedAccount = accountRepository.findById(accNo)
                .orElseThrow(() -> new RuntimeException("Account not found with accNo: " + accNo));
            customer.setAccount(managedAccount);
        }

        return repo.save(customer);
    }


    @Override
    public List<Customer> getAllCustomers() {
        return repo.findAll();
    }

    @Override
    public Customer getCustomerById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public Customer updateCustomer(Long id, Customer updated) {
        Customer existing = repo.findById(id).orElse(null);
        if (existing != null) {
            existing.setCustomerName(updated.getCustomerName());
            existing.setCustomerPhno(updated.getCustomerPhno());
            existing.setCustomerAddress(updated.getCustomerAddress());
            existing.setCustomerType(updated.getCustomerType());
            return repo.save(existing);
        }
        return null;
    }

    @Override
    public void deleteCustomer(Long id) {
        repo.deleteById(id);
    }
    
    @Override
    public List<Customer> getCustomersByBranchId(Long branchId) {
        return repo.findCustomersByBranchId(branchId);
    }

}