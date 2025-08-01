import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { toast } from "@/hooks/use-toast";
import { User2, Plus } from "lucide-react";

const AdminEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    role: "",
    sal: "",
    branch: { branchId: 1 },
  });

  const [editEmployee, setEditEmployee] = useState<any | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any | null>(null);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  const fetchEmployees = async () => {
    try {
      const response = await fetch("http://localhost:8085/employees");
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch employees",
        variant: "destructive",
      });
    }
  };

  const handleRegisterClick = (employee: any) => {
    setSelectedEmployee(employee);
    setLoginForm({ username: "", password: "" });
    setLoginDialogOpen(true);
  };

  const handleRegisterEmployee = async () => {
    if (!selectedEmployee) return;

    const loginPayload = {
      username: loginForm.username,
      password: loginForm.password,
      role: "employee",
      employee: selectedEmployee
        ? { employeesId: selectedEmployee.employeesId }
        : null,
    };

    try {
      const response = await fetch("http://localhost:8085/logins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginPayload),
      });
      if (response.ok) {
        toast({
          title: "Success",
          description: "Employee registered in login table",
        });
        setLoginDialogOpen(false);
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Error",
        description: "Failed to register employee",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddEmployee = async () => {
    try {
      const response = await fetch("http://localhost:8085/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmployee),
      });

      if (response.ok) {
        toast({ title: "Success", description: "Employee added" });
        setNewEmployee({
          name: "",
          role: "",
          sal: "",
          branch: { branchId: 1 },
        });
        setIsDialogOpen(false);
        fetchEmployees();
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Error",
        description: "Could not add employee",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (employee: any) => {
    setEditEmployee({ ...employee });
    setIsEditDialogOpen(true);
  };

  const handleUpdateEmployee = async () => {
    try {
      const response = await fetch(
        `http://localhost:8085/employees/${editEmployee.employeesId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editEmployee),
        }
      );

      if (response.ok) {
        toast({
          title: "Updated",
          description: "Employee updated successfully",
        });
        setIsEditDialogOpen(false);
        setEditEmployee(null);
        fetchEmployees();
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Error",
        description: "Could not update employee",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );
    if (!confirmed) return;

    try {
      const response = await fetch(`http://localhost:8085/employees/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast({ title: "Deleted", description: `Employee id:${id} deleted.` });
        setEmployees(employees.filter((emp) => emp.employeesId !== id));
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Error",
        description: "Could not delete employee",
        variant: "destructive",
      });
    }
  };

  const filteredEmployees = searchId
    ? employees.filter((emp) => emp.employeesId.toString().includes(searchId))
    : employees;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <User2 className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Employees</h2>
        </div>

        <div className="flex items-center space-x-2">
          <Input
            placeholder="Search by ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-48 bg-input text-foreground border-border rounded-lg"
          />
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2 rounded-lg shadow-sm">
                <Plus className="h-4 w-4" />
                <span>Add Employee</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border rounded-lg shadow-lg">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">
                  Add New Employee
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Label>Name</Label>
                <Input
                  value={newEmployee.name}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, name: e.target.value })
                  }
                />

                <Label>Role</Label>
                <Input
                  value={newEmployee.role}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, role: e.target.value })
                  }
                />

                <Label>Salary</Label>
                <Input
                  type="number"
                  value={newEmployee.sal}
                  onChange={(e) =>
                    setNewEmployee({ ...newEmployee, sal: e.target.value })
                  }
                />

                <Label>Branch ID</Label>
                <Input
                  type="number"
                  value={newEmployee.branch.branchId}
                  onChange={(e) =>
                    setNewEmployee({
                      ...newEmployee,
                      branch: { branchId: parseInt(e.target.value) },
                    })
                  }
                />

                <Button onClick={handleAddEmployee} className="w-full">
                  Add Employee
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="bg-card border-border rounded-lg shadow-sm">
        <CardContent className="p-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Branch ID</TableHead>

                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((emp) => (
                <TableRow key={emp.employeesId}>
                  <TableCell>{emp.employeesId}</TableCell>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.role}</TableCell>
                  <TableCell>{emp.sal}</TableCell>
                  <TableCell>{emp.branchId}</TableCell>

                  <TableCell className="flex space-x-2">
                    <Button variant="outline" onClick={() => handleEdit(emp)}>
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(emp.employeesId)}
                    >
                      Delete
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => handleRegisterClick(emp)}
                    >
                      Register
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-card border-border rounded-lg shadow-lg">
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
          </DialogHeader>
          {editEmployee && (
            <div className="space-y-4">
              <Label>Name</Label>
              <Input
                value={editEmployee.name}
                onChange={(e) =>
                  setEditEmployee({ ...editEmployee, name: e.target.value })
                }
              />

              <Label>Role</Label>
              <Input
                value={editEmployee.role}
                onChange={(e) =>
                  setEditEmployee({ ...editEmployee, role: e.target.value })
                }
              />

              <Label>Salary</Label>
              <Input
                type="number"
                value={editEmployee.sal}
                onChange={(e) =>
                  setEditEmployee({
                    ...editEmployee,
                    sal: parseFloat(e.target.value),
                  })
                }
              />

              <Label>Branch ID</Label>
              <Input
                type="number"
                value={editEmployee.branchId}
                onChange={(e) =>
                  setEditEmployee({
                    ...editEmployee,
                    branch: { branchId: parseInt(e.target.value) },
                  })
                }
              />

              <Button onClick={handleUpdateEmployee} className="w-full">
                Update
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen}>
        <DialogContent className="bg-card border-border rounded-lg shadow-lg">
          <DialogHeader>
            <DialogTitle>Register Employee</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Label>Employee ID</Label>
            <Input value={selectedEmployee?.employeesId || ""} disabled />
            <Label>Username</Label>
            <Input
              value={loginForm.username}
              onChange={(e) =>
                setLoginForm({ ...loginForm, username: e.target.value })
              }
            />
            <Label>Password</Label>
            <Input
              type="password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
            />
            <Button onClick={handleRegisterEmployee} className="w-full">
              Register
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminEmployees;
