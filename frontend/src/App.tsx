import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Login from "./pages/Login";
import AdminDashboardTabs from "./pages/AdminDashboardTabs";
import AdminBranches from "./pages/admin/AdminBranches";
import AdminEmployees from "./pages/admin/AdminEmployees";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminLoans from "./pages/admin/AdminLoans";
import UserDashboard from "./pages/UserDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin" element={<AdminDashboardTabs />}>
              <Route path="branches" element={<AdminBranches />} />
              <Route path="employees" element={<AdminEmployees />} />
              <Route path="customers" element={<AdminCustomers />} />
              <Route path="loans" element={<AdminLoans />} />
            </Route>
            <Route path="/admin-dashboard" element={<AdminDashboardTabs />} />
            <Route path="/user-dashboard" element={<UserDashboard />} />
            <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
