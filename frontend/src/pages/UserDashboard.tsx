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
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import {
  CreditCard,
  TrendingDown,
  TrendingUp,
  DollarSign,
  Plus,
  Minus,
  LogOut,
  User,
  StarIcon,
} from "lucide-react";
import {
  fetchAccountData,
  fetchBranchData,
  fetchCustomerData,
  fetchUserTransactions,
  depositAmount as depositAmountApi,
  withdrawAmount as withdrawAmountApi,
  fetchLoanData,
  useOverdraftAmount,
  transferAmount,
} from "@/services/api";
import { ApplyLoanForm } from "./ApplyLoanForm";

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [accountInfo, setAccountInfo] = useState<any>(null);
  const [branchInfo, setBranchInfo] = useState<any>(null);
  const [customerInfo, setCustomerInfo] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loansInfo, setLoansInfo] = useState<any[]>([]);

  const [transferAmountValue, setTransferAmountValue] = useState("");
const [toAccNo, setToAccNo] = useState("");


  useEffect(() => {
    const fetchData = async () => {
      if (user?.customerId) {
        const customer = await fetchCustomerData(user.customerId);
        setCustomerInfo(customer);

        if (customer?.accNo) {
          const account = await fetchAccountData(customer.accNo);
          setAccountInfo(account);

          const txns = await fetchUserTransactions(customer.accNo);
          setTransactions(txns);

          const loanData = await fetchLoanData(customer.accNo); // fetch loans
          setLoansInfo(loanData);

          if (account?.branchId) {
            const branch = await fetchBranchData(account.branchId);
            setBranchInfo(branch);
          }
        }
      }
      console.log("account",accountInfo);
    };

    fetchData();
  }, [user]);

  const refreshTransactions = async () => {
    if (accountInfo?.accNo) {
      const txns = await fetchUserTransactions(accountInfo.accNo);
      setTransactions(txns);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const handleDeposit = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid deposit amount.",
        variant: "destructive",
      });
      return;
    }
    try {
      await depositAmountApi(
        accountInfo.accNo,
        branchInfo.branchId,
        parseFloat(depositAmount)
      );
      toast({
        title: "Deposit Successful",
        description: `Rs ${depositAmount} has been deposited.`,
      });
      setDepositAmount("");
      refreshTransactions();
    } catch (err) {
      toast({
        title: "Deposit Failed",
        description: "There was an error processing the deposit.",
        variant: "destructive",
      });
    }
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid withdrawal amount.",
        variant: "destructive",
      });
      return;
    }

    const currentBalance = parseFloat(accountInfo?.balance || "0");
    const amount = parseFloat(withdrawAmount);
    if (amount > currentBalance) {
      toast({
        title: "Insufficient Funds",
        description: "You don't have enough balance.",
        variant: "destructive",
      });
      return;
    }

    try {
      await withdrawAmountApi(accountInfo.accNo, branchInfo.branchId, amount);
      toast({
        title: "Withdrawal Successful",
        description: `Rs ${withdrawAmount} has been withdrawn.`,
      });
      setWithdrawAmount("");
      refreshTransactions();
    } catch (err) {
      toast({
        title: "Withdrawal Failed",
        description: "There was an error processing the withdrawal.",
        variant: "destructive",
      });
    }
  };

  const handleOverdraft = async () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid overdraft amount.",
        variant: "destructive",
      });
      return;
    }

    const availableOverdraft =
      parseFloat(accountInfo?.overdraftTotal || "0") -
      parseFloat(accountInfo?.overdraftUsed || "0");

    const amount = parseFloat(withdrawAmount);
    if (amount > availableOverdraft) {
      toast({
        title: "Overdraft Limit Exceeded",
        description: "Requested amount exceeds available overdraft.",
        variant: "destructive",
      });
      return;
    }

    try {
      await useOverdraftAmount(accountInfo.accNo, branchInfo.branchId, amount);
      toast({
        title: "Overdraft Successful",
        description: `Rs ${withdrawAmount} used from overdraft.`,
      });
      setWithdrawAmount("");
      refreshTransactions();
    } catch (err) {
      toast({
        title: "Overdraft Failed",
        description: "There was an error processing the overdraft.",
        variant: "destructive",
      });
    }
  };

  const loans = accountInfo?.loans || [];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <User className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  User Dashboard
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
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Account Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Account Number</p>
                <p className="text-lg font-semibold text-foreground">
                  {accountInfo?.accNo}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Type</p>
                <p className="text-lg font-semibold text-foreground">
                  {accountInfo?.accType}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Branch</p>
                <p className="text-lg font-semibold text-foreground">
                  {branchInfo?.branchName}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Balance</p>
                <p className="text-2xl font-bold text-success">
                  Rs {accountInfo?.balance?.toFixed(2)}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Overdraft Total</p>
                <p className="text-lg font-semibold text-foreground">
                  {accountInfo?.overdraftTotal}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Overdraft Used</p>
                <p className="text-lg font-semibold text-foreground">
                  {accountInfo?.overdraftUsed}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Plus className="h-5 w-5 text-success" />
                <span>Deposit</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-success hover:bg-success/90 text-success-foreground">
                    Make Deposit
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Make a Deposit</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Label htmlFor="deposit-amount">Amount</Label>
                    <Input
                      id="deposit-amount"
                      type="number"
                      placeholder="0.00"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                    />
                    <Button
                      onClick={handleDeposit}
                      className="w-full bg-success hover:bg-success/90"
                    >
                      Confirm Deposit
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Minus className="h-5 w-5 text-destructive" />
                <span>Withdrawal</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full border-destructive text-destructive hover:bg-destructive hover:text-white"
                  >
                    Make Withdrawal
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Make a Withdrawal</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Label htmlFor="withdraw-amount">Amount</Label>
                    <Input
                      id="withdraw-amount"
                      type="number"
                      placeholder="0.00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                    <Button
                      onClick={handleWithdraw}
                      variant="destructive"
                      className="w-full"
                    >
                      Confirm Withdrawal
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <StarIcon className="h-5 w-5 text-[hsl(var(--deep-navy))] " />
                <span>Overdraft</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full border-[hsl(var(--deep-navy))] text-white hover:bg-white hover:text-[hsl(var(--deep-navy))]   bg-[hsl(var(--deep-navy))] "
                  >
                    Use Overdraft
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Use Overdraft</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Label htmlFor="withdraw-amount">Amount</Label>
                    <Input
                      id="withdraw-amount"
                      type="number"
                      placeholder="0.00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                    <Button
                      onClick={handleOverdraft}
                      variant="destructive"
                      className="w-full  bg-[hsl(var(--deep-navy))]  hover:bg-white hover:text-[hsl(var(--deep-navy))] border-[hsl(var(--deep-navy))]  "
                    >
                      Confirm
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
  <CardHeader>
    <CardTitle className="text-lg flex items-center space-x-2">
      <TrendingUp className="h-5 w-5 text-blue-600" />
      <span>Transfer</span>
    </CardTitle>
  </CardHeader>
  <CardContent>
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
          Transfer Funds
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Transfer to Another Account</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="to-acc">Recipient Account Number</Label>
            <Input
              id="to-acc"
              type="number"
              value={toAccNo}
              onChange={(e) => setToAccNo(e.target.value)}
              placeholder="Enter recipient account number"
            />
          </div>
          <div>
            <Label htmlFor="transfer-amount">Amount</Label>
            <Input
              id="transfer-amount"
              type="number"
              value={transferAmountValue}
              onChange={(e) => setTransferAmountValue(e.target.value)}
              placeholder="Enter amount to transfer"
            />
          </div>
          <Button
            onClick={async () => {
              if (!transferAmountValue || !toAccNo) {
                toast({
                  title: "Invalid Input",
                  description: "Please enter both account number and amount.",
                  variant: "destructive",
                });
                return;
              }

              try {
                await transferAmount(
                  accountInfo.accNo,
                  Number(toAccNo),
                  Number(transferAmountValue)
                );
                toast({
                  title: "Transfer Successful",
                  description: `₹${transferAmountValue} sent to account ${toAccNo}`,
                });
                setTransferAmountValue("");
                setToAccNo("");
                refreshTransactions();
              } catch (err) {
                toast({
                  title: "Transfer Failed",
                  description: "Could not complete the transfer.",
                  variant: "destructive",
                });
              }
            }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Confirm Transfer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  </CardContent>
</Card>

        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Recent Transactions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Credit/Debit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center text-muted-foreground"
                    >
                      No transactions available.
                    </TableCell>
                  </TableRow>
                ) : (
                  transactions.map((t: any, idx: number) => (
                    <TableRow key={idx}>
                      <TableCell>{t.transactionDate || "—"}</TableCell>
                      <TableCell className="font-medium">
                        {t.transactionType || "—"}
                      </TableCell>
                      <TableCell
                        className={
                          parseFloat(t.transactionAmount) > 0
                            ? "text-success"
                            : "text-destructive"
                        }
                      >{`Rs ${t.transactionAmount}`}</TableCell>
                      <TableCell className="capitalize flex items-center space-x-1">
                        {t.transactionType?.toLowerCase() === "deposit" ? (
                          <>
                            <TrendingUp className="h-4 w-4 text-success" />
                            <span>credit</span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="h-4 w-4 text-destructive" />
                            <span>debit</span>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex justify-between items-center">
            <CardTitle className="text-xl">Loan Information</CardTitle>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="text-sm">
                  <Plus className="h-4 w-4 mr-1" />
                  Apply for Loan
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Apply for a New Loan</DialogTitle>
                </DialogHeader>
                <ApplyLoanForm
                  accNo={accountInfo?.accNo}
                  branchId={branchInfo?.branchId}
                  customerId={customerInfo?.customerId}
                  onSuccess={refreshTransactions}
                />
              </DialogContent>
            </Dialog>
          </CardHeader>

          <CardContent>
            {loansInfo.length === 0 ? (
              <p className="text-muted-foreground">No loans available.</p>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {loansInfo.map((loan: any, idx: number) => (
                  <div key={idx} className="border rounded-xl p-4 w-full">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Loan ID</p>
                        <p className="font-semibold">{loan.loanId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Type</p>
                        <p className="font-semibold">{loan.loanType}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Amount</p>
                        <p className="font-semibold text-destructive">
                          ₹{loan.loanAmount}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Interest Rate
                        </p>
                        <p className="font-semibold">{loan.interestRate}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Duration
                        </p>
                        <p className="font-semibold">{loan.duration} months</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className="font-semibold">{loan.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;
