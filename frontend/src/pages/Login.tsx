import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Shield, Eye, EyeOff } from "lucide-react";
import CustomerDetailsForm from "./CustomerDetailsForm";

const Login = () => {
  const [role, setRole] = useState<UserRole>("user");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [showAccountCreation, setShowAccountCreation] = useState(false);
  const [accountType, setAccountType] = useState("savings");
  const [initialBalance, setInitialBalance] = useState("");
  const [branchId, setBranchId] = useState("");
  const [overdraftTotal, setOverdraftTotal] = useState("");
  const [overdraftUsed, setOverdraftUsed] = useState("");
  const [newAccountNo, setNewAccountNo] = useState<number | null>(null);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [createdCustomerId, setCreatedCustomerId] = useState<number | null>(
    null
  );

  const handleRegister = async () => {
    if (username.length < 5 || !/^[a-zA-Z0-9_]+$/.test(username)) {
      toast({
        title: "Invalid Username",
        description: "Username must be at least 5 characters and alphanumeric.",
        variant: "destructive",
      });
      return;
    }

    if (
      password.length < 6 ||
      !/[a-zA-Z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      toast({
        title: "Weak Password",
        description:
          "Password must be at least 6 characters and contain both letters and numbers.",
        variant: "destructive",
      });
      return;
    }

    if (isNaN(Number(customerId)) || Number(customerId) <= 0) {
      toast({
        title: "Invalid Customer ID",
        description: "Customer ID must be a positive number.",
        variant: "destructive",
      });
      return;
    }

    if (!username || !password) {
      toast({
        title: "Missing fields",
        description: "Username and Password are required.",
        variant: "destructive",
      });
      return;
    }

    if (!customerId) {
      toast({
        title: "Missing Customer ID",
        description: "Customer ID is required for user registration.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8085/logins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          role: "user",
          customer: {
            customerId: parseInt(customerId),
          },
        }),
      });

      if (response.ok) {
        toast({ title: "Registered Successfully", variant: "default" });
        setIsRegister(false);
        setUsername("");
        setPassword("");
        setCustomerId("");
      } else {
        const error = await response.text();
        toast({
          title: "Registration Failed",
          description: error,
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to register user.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password || !role) {
      toast({
        title: "Missing Information",
        description: "Fill all fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8085/logins/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const user = await res.json();
        if (user.role === role) {
          setUser({
            id: user.employee?.employeesId || user.customer?.customerId || 0,
            username: user.username,
            role: user.role,
            employeeId: user.employee?.employeesId,
            branchId: user.employee?.branchId,
            customerId: user.customer?.customerId,
          });
          toast({
            title: "Login Successful",
            description: `Welcome, ${username}`,
            variant: "default",
          });

          switch (role) {
            case "admin":
              navigate("/admin/branches");
              break;
            case "employee":
              navigate("/employee-dashboard");
              break;
            case "user":
              navigate("/user-dashboard");
              break;
          }
        } else {
          toast({
            title: "Role Mismatch",
            description: `Expected role: ${user.role}`,
            variant: "destructive",
          });
        }
      } else {
        toast({
          title: "Login Failed",
          description: "Invalid credentials",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Server error",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomerCreated = (id: number) => {
    setCreatedCustomerId(id);
    setShowCustomerForm(false);
    setIsRegister(true);
    toast({
      title: "Customer Created",
      description: `Your Customer ID is: ${id}`,
      variant: "default",
    });
  };

  const handleCreateAccount = async () => {
    if (!accountType || !initialBalance || !branchId) {
      toast({
        title: "Missing Details",
        description: "Please fill in all account fields.",
        variant: "destructive",
      });
      return;
    }

    if (isNaN(Number(initialBalance)) || Number(initialBalance) < 500) {
      toast({
        title: "Invalid Balance",
        description: "Initial balance must be at least ₹500.",
        variant: "destructive",
      });
      return;
    }

    if (isNaN(Number(branchId)) || Number(branchId) <= 0) {
      toast({
        title: "Invalid Branch ID",
        description: "Branch ID must be a positive number.",
        variant: "destructive",
      });
      return;
    }

    const accountData: any = {
      accType: accountType,
      balance: parseFloat(initialBalance),
      branch: { branchId: parseInt(branchId) },
    };

    if (accountType === "current") {
      accountData.overdraftTotal = parseFloat(overdraftTotal || "0");
      accountData.overdraftUsed = parseFloat(overdraftUsed || "0");
    }

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8085/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(accountData),
      });

      if (response.ok) {
        const data = await response.json();
        setNewAccountNo(data.accNo);
        setShowCustomerForm(true);
        toast({
          title: "Account Created",
          description: "Account created successfully.",
          variant: "default",
        });
        setCustomerId("");
        setIsRegister(true);
        setShowAccountCreation(false);
      } else {
        const error = await response.text();
        toast({
          title: "Account Creation Failed",
          description: error,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create account",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {showCustomerForm && newAccountNo && (
        <CustomerDetailsForm
          accountId={newAccountNo}
          onCustomerCreated={handleCustomerCreated}
        />
      )}
      {!showCustomerForm && (
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <Shield className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground">
              🏦{" "}
              {isRegister
                ? "Register"
                : showAccountCreation
                ? "Create Account"
                : "Login"}{" "}
              to Bank
            </h1>
            <p className="text-muted-foreground">
              {isRegister
                ? "Create a new user account"
                : showAccountCreation
                ? "Open a new bank account to get started"
                : "Access your account securely"}
            </p>
          </div>

          {showAccountCreation ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Account Type</Label>
                <Select value={accountType} onValueChange={setAccountType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="savings">Savings</SelectItem>
                    <SelectItem value="current">Current</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Initial Balance</Label>
                <Input
                  type="number"
                  value={initialBalance}
                  onChange={(e) => setInitialBalance(e.target.value)}
                  placeholder="Enter initial amount"
                />
              </div>

              {accountType === "current" && (
                <>
                  <div className="space-y-2">
                    <Label>Overdraft Total</Label>
                    <Input
                      type="number"
                      value={overdraftTotal}
                      onChange={(e) => setOverdraftTotal(e.target.value)}
                      placeholder="Enter overdraft total"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label>Branch ID</Label>
                <Input
                  type="number"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  placeholder="Enter branch ID"
                />
              </div>

              <Button
                onClick={handleCreateAccount}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? "Creating..." : "Create Account"}
              </Button>

              <div className="text-center text-sm mt-2">
                <button
                  className="text-primary font-semibold"
                  onClick={() => setShowAccountCreation(false)}
                >
                  Back to Login
                </button>
              </div>

              {newAccountNo && (
                <div className="text-center mt-4 text-green-600 font-semibold">
                  Account created successfully! Your Account Number is:{" "}
                  {newAccountNo}
                </div>
              )}
            </div>
          ) : (
            <form
              onSubmit={
                isRegister
                  ? (e) => {
                      e.preventDefault();
                      handleRegister();
                    }
                  : handleLogin
              }
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                />
              </div>

              <div className="space-y-2 relative">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
                <div
                  className="absolute right-3 top-9 cursor-pointer text-muted-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </div>
              </div>

              {isRegister && (
                <div className="space-y-2">
                  <Label htmlFor="customerId">Customer ID</Label>
                  <Input
                    id="customerId"
                    type="number"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    placeholder="Enter your Customer ID"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>User Role</Label>
                <Select
                  value={role}
                  onValueChange={(value) => setRole(value as UserRole)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="user">User</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading
                  ? isRegister
                    ? "Registering..."
                    : "Logging in..."
                  : isRegister
                  ? "Register"
                  : "Login"}
              </Button>

              <div className="text-center text-sm mt-2">
                {isRegister ? (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsRegister(false);
                        setUsername("");
                        setPassword("");
                        setCustomerId("");
                      }}
                      className="text-primary font-semibold"
                    >
                      Login
                    </button>
                  </>
                ) : (
                  <>
                    New here?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setShowAccountCreation(true);
                        setUsername("");
                        setPassword("");
                      }}
                      className="text-primary font-semibold"
                    >
                      Create Account
                    </button>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default Login;
