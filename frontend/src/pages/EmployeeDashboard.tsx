import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import {
  Building2,
  Users,
  CreditCard,
  DollarSign,
  Edit,
  LogOut,
  UserCheck,
} from "lucide-react";
import {
  fetchAccountsByCustomer,
  fetchBranchData,
  fetchCustomerData,
  fetchCustomersByBranch,
  fetchEmployeeData,
  fetchLoansByBranch,
  fetchTransactionsByBranch,
} from "@/services/api";
import CustomerEditForm from "./CustomerEditForm";

const EmployeeDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [editedCustomer, setEditedCustomer] = useState<any>({});
  const [branchInfo, setBranchInfo] = useState<any>(null);
  const [employeeInfo, setEmployeeInfo] = useState<any>(null);
  const [customerInfo, setCustomerInfo] = useState<any>(null);
  const [transactionsInfo, setTransactionsInfo] = useState<any>(null);
  const [loansInfo, setLoansInfo] = useState<any>(null);
  const [customerAccounts, setCustomerAccounts] = useState<
    Record<number, any[]>
  >({});

  const [customerLoanMap, setCustomerLoanMap] = useState<Record<number, any>>(
    {}
  );
  const [transactionCustomerMap, setTransactionCustomerMap] = useState<
    Record<number, any>
  >({});

  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const [selectedLoan, setSelectedLoan] = useState<any | null>(null);
  const [loanEditDialogOpen, setLoanEditDialogOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
       console.log("USER:", user);
      if (user?.branchId) {
        const employee = await fetchEmployeeData(user.employeeId);
        setEmployeeInfo(employee);

        const branch = await fetchBranchData(employee.branchId);
        setBranchInfo(branch);

        const customer = await fetchCustomersByBranch(employee.branchId);
        setCustomerInfo(customer);

        const transactions = await fetchTransactionsByBranch(employee.branchId);
        setTransactionsInfo(transactions);

        const loans = await fetchLoansByBranch(employee.branchId);
        setLoansInfo(loans);

        console.log("employee ", employee);
        console.log("branch ", branch);
        console.log("transactions ", transactions);
        console.log("loan ", loans);
        console.log("customers ", customer);

        const accountMap: Record<number, any[]> = {};
        await Promise.all(
          customer.map(async (customer: any) => {
            const accounts = await fetchAccountsByCustomer(customer.customerId);
            accountMap[customer.customerId] = accounts;
          })
        );
        setCustomerAccounts(accountMap);
        console.log(accountMap);

        const loanCustomerIdsSet = new Set<number>();
        const transactionCustomerIdsSet = new Set<number>();

        // Collect unique customerIds from loans and transactions
        loans.forEach((loan: any) => {
          if (loan.customerId) {
            loanCustomerIdsSet.add(Number(loan.customerId));
          }
        });

        transactions.forEach((txn: any) => {
          if (txn.customerId) {
            transactionCustomerIdsSet.add(Number(txn.customerId));
          }
        });

        // Fetch loan-related customer data
        const customerLoanMap: Record<number, any> = {};
        await Promise.all(
          Array.from(loanCustomerIdsSet).map(async (id) => {
            try {
              const customer = await fetchCustomerData(id);
              customerLoanMap[id] = customer;
            } catch (error) {
              console.error(
                `Error fetching loan customer with ID ${id}`,
                error
              );
            }
          })
        );

        // Fetch transaction-related customer data
        const transactionCustomerMap: Record<number, any> = {};
        await Promise.all(
          Array.from(transactionCustomerIdsSet).map(async (id) => {
            try {
              const customer = await fetchCustomerData(id);
              transactionCustomerMap[id] = customer;
            } catch (error) {
              console.error(
                `Error fetching transaction customer with ID ${id}`,
                error
              );
            }
          })
        );

        setCustomerLoanMap(customerLoanMap);
        setTransactionCustomerMap(transactionCustomerMap);
      }
    };
    fetchData();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const handleEditLoan = (loan: any) => {
    setSelectedLoan({ ...loan });
    setLoanEditDialogOpen(true);
  };

  const handleUpdateLoan = async () => {
    if (!selectedLoan) return;
    try {
      const res = await fetch(
        `http://localhost:8085/loans/${selectedLoan.loanId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(selectedLoan),
        }
      );

      if (res.ok) {
        toast({ title: "Loan Updated", description: "Loan details updated." });
        if (user?.branchId) {
          const loans = await fetchLoansByBranch(user.branchId);
          setLoansInfo(loans);
        }
        setLoanEditDialogOpen(false);
      } else {
        throw new Error();
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to update loan",
        variant: "destructive",
      });
    }
  };

  const handleSaveCustomer = () => {
    toast({
      title: "Customer Updated",
      description: `${editedCustomer.name}'s information has been updated successfully.`,
    });
    setSelectedCustomer(null);
    setEditedCustomer({});
  };

  const handleEditCustomer = (customer: any) => {
    setSelectedCustomer(customer);
    setEditDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setEditDialogOpen(false);
    setSelectedCustomer(null);
  };

  const handleCustomerUpdate = () => {
    if (user?.branchId) {
      fetchCustomersByBranch(user.branchId).then(setCustomerInfo);
    }
    handleCloseDialog();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <UserCheck className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Employee Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Welcome back, {user?.username}
                </p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Branch Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl flex items-center space-x-2">
              <Building2 className="h-5 w-5" />
              <span>Assigned Branch</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {branchInfo ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Branch Id</p>
                  <p className="text-lg font-semibold text-foreground">
                    {branchInfo.branchId}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Branch Name</p>
                  <p className="text-lg font-semibold text-foreground">
                    {branchInfo.branchName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-lg font-semibold text-foreground">
                    {branchInfo.branchLoc}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Employees
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {branchInfo.employees.length}
                  </p>
                </div>
              </div>
            ) : (
              <p>Loading branch information...</p>
            )}
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Branch Customers
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(customerInfo)
                  ? customerInfo.length
                  : "Loading..."}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Transactions
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(transactionsInfo)
                  ? transactionsInfo.length
                  : "Loading..."}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Loans</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {Array.isArray(loansInfo) ? loansInfo.length : "Loading..."}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer Management */}
        <Card className="col-span-1 xl:col-span-1 mb-8">
          <CardHeader>
            <CardTitle>Branch Customers</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.isArray(customerInfo) && customerInfo.length > 0 ? (
                  customerInfo.map((customer) => (
                    <TableRow key={customer.customerId}>
                      <TableCell className="font-medium">
                        {customer.customerName}
                      </TableCell>
                      <TableCell>
                        {customerAccounts[customer.customerId]?.[0]?.accType ||
                          "N/A"}
                      </TableCell>
                      <TableCell className="text-success font-semibold">
                        ₹
                        {customerAccounts[
                          customer.customerId
                        ]?.[0]?.balance?.toLocaleString() || "0.00"}
                      </TableCell>

                      <TableCell>{customer.customerPhno}</TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditCustomer(customer)}
                          className="flex items-center space-x-1"
                        >
                          <Edit className="h-3 w-3" />
                          <span>Edit</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground"
                    >
                      No customers found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Loan Summary */}
        <Card className="col-span-1 xl:col-span-1 mb-8">
          <CardHeader>
            <CardTitle>Managed Loans</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Interest Rate</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.isArray(loansInfo) && loansInfo.length > 0 ? (
                  loansInfo.map((loan) => (
                    <TableRow key={loan.loanId}>
                      <TableCell>
                        {loan.customerId &&
                        customerLoanMap[Number(loan.customerId)]
                          ? customerLoanMap[Number(loan.customerId)]
                              .customerName
                          : "N/A"}
                      </TableCell>

                      <TableCell>
                        ₹{loan.loanAmount?.toLocaleString() || "0.00"}
                      </TableCell>
                      <TableCell>{loan.interestRate || "N/A"}</TableCell>
                      <TableCell>{loan.duration || "N/A"}</TableCell>
                      <TableCell>{loan.loanType || "N/A"}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            loan.loanStatus === "Active"
                              ? "bg-success/10 text-success"
                              : loan.loanStatus === "Under Review"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-muted/10 text-muted-foreground"
                          }`}
                        >
                          {loan.status || "Unknown"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditLoan(loan)}
                          className="flex items-center space-x-1"
                        >
                          <Edit className="h-3 w-3" />
                          <span>Edit</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground"
                    >
                      No loans available.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card className="col-span-2 xl:col-span-1 mb-8">
          <CardHeader>
            <CardTitle>Branch Transaction History</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Id</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.isArray(transactionsInfo) &&
                transactionsInfo.length > 0 ? (
                  transactionsInfo.map((txn) => (
                    <TableRow key={txn.transactionId}>
                      <TableCell>{txn.transactionId}</TableCell>
                      <TableCell>{txn.transactionDate}</TableCell>

                      <TableCell>{txn.transactionType}</TableCell>
                      <TableCell
                        className={
                          txn.transactionType === "Deposit"
                            ? "text-success"
                            : txn.transactionType === "Withdrawal"
                            ? "text-destructive"
                            : "text-foreground"
                        }
                      >
                        ₹{txn.transactionAmount?.toLocaleString() || "0.00"}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center text-muted-foreground"
                    >
                      No transactions found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={loanEditDialogOpen} onOpenChange={setLoanEditDialogOpen}>
          <DialogContent className="bg-card max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Loan</DialogTitle>
            </DialogHeader>
            {selectedLoan && (
              <div className="space-y-4">
                <Label>Loan Amount</Label>
                <Input
                  value={selectedLoan.loanAmount}
                  onChange={(e) =>
                    setSelectedLoan({
                      ...selectedLoan,
                      loanAmount: e.target.value,
                    })
                  }
                />
                <Label>Interest Rate</Label>
                <Input
                  value={selectedLoan.interestRate}
                  onChange={(e) =>
                    setSelectedLoan({
                      ...selectedLoan,
                      interestRate: e.target.value,
                    })
                  }
                />
                <Label>Duration</Label>
                <Input
                  value={selectedLoan.duration}
                  onChange={(e) =>
                    setSelectedLoan({
                      ...selectedLoan,
                      duration: e.target.value,
                    })
                  }
                />
                <Label>Loan Type</Label>
                <Input
                  value={selectedLoan.loanType}
                  onChange={(e) =>
                    setSelectedLoan({
                      ...selectedLoan,
                      loanType: e.target.value,
                    })
                  }
                />
                <Label>Status</Label>
                <select
                  className="w-full p-2 rounded-md bg-background text-foreground border"
                  value={selectedLoan.status}
                  onChange={(e) =>
                    setSelectedLoan({ ...selectedLoan, status: e.target.value })
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Completed">Completed</option>
                </select>
                <Button onClick={handleUpdateLoan} className="w-full">
                  Update Loan
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Customer Info</DialogTitle>
            </DialogHeader>
            {selectedCustomer && (
              <CustomerEditForm
                customer={selectedCustomer}
                onClose={handleCloseDialog}
                onSave={handleCustomerUpdate}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
