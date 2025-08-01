import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate, useLocation, Outlet, Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import {
  Building2,
  Users,
  CreditCard,
  DollarSign,
  LogOut,
  Shield,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import axios from "axios";

// Mock data for stats
const mockBranches = [
  {
    id: 1,
    name: "Main Branch",
    location: "Downtown",
    manager: "John Smith",
    employees: 15,
  },
  {
    id: 2,
    name: "North Branch",
    location: "North District",
    manager: "Sarah Johnson",
    employees: 12,
  },
  {
    id: 3,
    name: "South Branch",
    location: "South District",
    manager: "Mike Wilson",
    employees: 10,
  },
];

const mockEmployees = [
  {
    id: 1,
    name: "Alice Brown",
    role: "Teller",
    branch: "Main Branch",
    salary: "$45,000",
  },
  {
    id: 2,
    name: "Bob Davis",
    role: "Loan Officer",
    branch: "North Branch",
    salary: "$55,000",
  },
  {
    id: 3,
    name: "Carol White",
    role: "Manager",
    branch: "South Branch",
    salary: "$75,000",
  },
];

const mockCustomers = [
  {
    id: 1,
    name: "David Miller",
    accountNumber: "ACC001",
    balance: "$15,420",
    branch: "Main Branch",
  },
  {
    id: 2,
    name: "Emma Taylor",
    accountNumber: "ACC002",
    balance: "$8,750",
    branch: "North Branch",
  },
  {
    id: 3,
    name: "Frank Garcia",
    accountNumber: "ACC003",
    balance: "$23,100",
    branch: "South Branch",
  },
];

const mockLoans = [
  {
    id: 1,
    customer: "David Miller",
    amount: "$50,000",
    type: "Home Loan",
    status: "Active",
    officer: "Bob Davis",
  },
  {
    id: 2,
    customer: "Emma Taylor",
    amount: "$15,000",
    type: "Car Loan",
    status: "Pending",
    officer: "Alice Brown",
  },
  {
    id: 3,
    customer: "Frank Garcia",
    amount: "$100,000",
    type: "Business Loan",
    status: "Active",
    officer: "Carol White",
  },
];

const AdminDashboardTabs = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [bank, setBank] = useState(null);
  const [branches, setBranches] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loans,setLoans]=useState([]);

  const handleLogout = () => {
    logout();
    navigate("/");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const getCurrentTab = () => {
    const path = location.pathname;
    if (path.includes("/branches")) return "branches";
    if (path.includes("/employees")) return "employees";
    if (path.includes("/customers")) return "customers";
    if (path.includes("/loans")) return "loans";
    return "branches";
  };

  const fetchBranches = async () => {
    try {
      const res = await fetch("http://localhost:8085/branches");
      const data = await res.json();
      setBranches(data);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to fetch branches",
        variant: "destructive",
      });
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:8085/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to fetch employees",
        variant: "destructive",
      });
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:8085/customers");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to fetch employees",
        variant: "destructive",
      });
    }
  };

  const fetchBank = async () => {
    try {
      const res = await axios.get("http://localhost:8085/banks/1");
      setBank(res.data);
    } catch (err) {
      console.error("Failed to fetch bank");
    }
  };

  const fetchLoans = async () => {
    try {
      const res = await axios.get("http://localhost:8085/loans");
      setLoans(res.data);
    } catch (err) {
      console.error("Failed to fetch loans");
    }
  };



  useEffect(() => {

    fetchBank();
    fetchBranches();
    fetchEmployees();
    fetchCustomers();
    fetchLoans();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Admin Dashboard
                </h1>
                {bank && (
                  <p className="text-muted-foreground">Bank: {bank.bankName}</p>
                )}
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center space-x-2 rounded-lg"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border rounded-lg shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Branches
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {branches.length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border rounded-lg shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Employees
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {employees.length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border rounded-lg shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Customers
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {customers.length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border rounded-lg shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Loans
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {loans.filter((l) => l.status === "Pending").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <Card className="bg-card border-border rounded-lg shadow-sm">
          <CardHeader className="pb-3">
            <Tabs value={getCurrentTab()}>
              <TabsList className="grid w-full grid-cols-4 bg-muted rounded-lg">
                <TabsTrigger value="branches" asChild>
                  <Link to="/admin/branches" className="rounded-lg">
                    <Building2 className="h-4 w-4 mr-2" />
                    Branches
                  </Link>
                </TabsTrigger>
                <TabsTrigger value="employees" asChild>
                  <Link to="/admin/employees" className="rounded-lg">
                    <Users className="h-4 w-4 mr-2" />
                    Employees
                  </Link>
                </TabsTrigger>
                <TabsTrigger value="customers" asChild>
                  <Link to="/admin/customers" className="rounded-lg">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Customers
                  </Link>
                </TabsTrigger>
                <TabsTrigger value="loans" asChild>
                  <Link to="/admin/loans" className="rounded-lg">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Loans
                  </Link>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-6">
            <Outlet />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboardTabs;
