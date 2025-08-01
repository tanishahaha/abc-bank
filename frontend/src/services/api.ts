export const fetchBranchData = async (branchId: number) => {
  try {
    const response = await fetch(`http://localhost:8085/branches/${branchId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch branch data (status ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching branch data:", error);
    return null;
  }
};

export const fetchCustomerData = async (customerId: number) => {
  try {
    const response = await fetch(`http://localhost:8085/customers/${customerId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch customer data (status ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return null;
  }
};

export const fetchEmployeeData = async (employeeId: number) => {
  try {
    const response = await fetch(`http://localhost:8085/employees/${employeeId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch customer data (status ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return null;
  }
};

export const fetchAccountData = async (accountId: number) => {
  try {
    const response = await fetch(`http://localhost:8085/accounts/${accountId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch account data (status ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching account data:", error);
    return null;
  }
};

export const fetchUserTransactions = async (accNo: number) => {
  try {
    const response = await fetch(`http://localhost:8085/transactions/account/${accNo}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch transactions (status ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
};


export const depositAmount = async (
  accNo: number,
  branchId: number,
  amount: number
) => {
  const url = `http://localhost:8085/transactions/deposit?accNo=${accNo}&branchId=${branchId}&amount=${amount}`;
  console.log("📤 Sending deposit request to:", url);
  const res = await fetch(url, {
    method: "POST",
  });
  console.log("📥 Response status:", res.status);

  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Deposit error:", errorText);
    throw new Error("Deposit API failed");
  }

  const json = await res.json();
  console.log("✅ Deposit successful:", json);
  return json;
};

export const withdrawAmount = async (
  accNo: number,
  branchId: number,
  amount: number
) => {
  const url = `http://localhost:8085/transactions/withdraw?accNo=${accNo}&branchId=${branchId}&amount=${amount}`;
  console.log("📤 Sending withdraw request to:", url);
  const res = await fetch(url, {
    method: "POST",
  });
  console.log("📥 Response status:", res.status);

  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Withdraw error:", errorText);
    throw new Error("Withdraw API failed");
  }

  const json = await res.json();
  console.log("✅ Withdraw successful:", json);
  return json;
};

export const fetchLoanData = async (accNo: number) => {
  try {
    const response = await fetch(`http://localhost:8085/loans/account/${accNo}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch loan data (status ${response.status})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching loan data:", error);
    return [];
  }
};

export const useOverdraftAmount = async (
  accNo: number,
  branchId: number,
  amount: number
) => {
  try {
    const url = `http://localhost:8085/transactions/overdraft?accNo=${accNo}&branchId=${branchId}&amount=${amount}`;
    console.log("📤 Sending overdraft request to:", url);

    const response = await fetch(url, {
      method: "POST",
    });

    console.log("📥 Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Overdraft error:", errorText);
      throw new Error("Overdraft API failed");
    }

    const json = await response.json();
    console.log("✅ Overdraft successful:", json);
    return json;
  } catch (error) {
    console.error("Error in overdraft request:", error);
    throw error;
  }
};


export const fetchCustomersByBranch = async (branchId: number) => {
  try {
    const res = await fetch(`http://localhost:8085/customers/branch/${branchId}`);
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
};

export const fetchLoansByBranch = async (branchId: number) => {
  try {
    const res = await fetch(`http://localhost:8085/loans/branch/${branchId}`);
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
};

export const fetchTransactionsByBranch = async (branchId: number) => {
  try {
    const res = await fetch(`http://localhost:8085/transactions/branch/${branchId}`);
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
};

export const fetchAccountsByCustomer = async (customerId: number) => {
  try {
    const response = await fetch(`http://localhost:8085/accounts/customer/${customerId}`);
    if (!response.ok) {
      throw new Error("Failed to fetch account data");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching accounts for customer:", error);
    return [];
  }
};

export const transferAmount = async (
  fromAccNo: number,
  toAccNo: number,
  amount: number
) => {
  const url = `http://localhost:8085/transactions/transfer?fromAccNo=${fromAccNo}&toAccNo=${toAccNo}&amount=${amount}`;
  const response = await fetch(url, { method: "POST" });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("❌ Transfer error:", errorText);
    throw new Error("Transfer API failed");
  }

  return await response.json();
};




