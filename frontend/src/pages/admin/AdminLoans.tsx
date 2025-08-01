import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";
import { DollarSign, Plus } from "lucide-react";

const AdminLoans = () => {
  const [loans, setLoans] = useState([]);
  const [newLoan, setNewLoan] = useState({
    duration: "",
    interestRate: "",
    loanAmount: "",
    loanType: "",
    account: { accNo: "" },
    branch: { branchId: "" },
    customer: { customerId: "" },
    status: "Pending",
  });

  const [editLoan, setEditLoan] = useState<any | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDialogOpen,setIsDialogOpen]=useState(false);

  const fetchLoans = async () => {
    try {
      const res = await fetch("http://localhost:8085/loans");
      const data = await res.json();
      setLoans(data);
    } catch {
      toast({
        title: "Error",
        description: "Failed to fetch loans",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleAddLoan = async () => {
    try {
      const res = await fetch("http://localhost:8085/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLoan),
      });

      if (res.ok) {
        toast({ title: "Success", description: "Loan added" });
        fetchLoans();
        setNewLoan({
          duration: "",
          interestRate: "",
          loanAmount: "",
          loanType: "",
          account: { accNo: "" },
          branch: { branchId: "" },
          customer: { customerId: "" },
          status: "Pending",
        });
      } else throw new Error();
      setIsDialogOpen(false);
    } catch {
      toast({
        title: "Error",
        description: "Could not add loan",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (loan: any) => {
    setEditLoan({ ...loan });
    setIsEditDialogOpen(true);
  };

  const handleUpdateLoan = async () => {
    try {
      const res = await fetch(
        `http://localhost:8085/loans/${editLoan.loanId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editLoan),
        }
      );

      if (res.ok) {
        toast({ title: "Updated", description: "Loan updated successfully" });
        fetchLoans();
        setIsEditDialogOpen(false);
      } else throw new Error();
    } catch {
      toast({
        title: "Error",
        description: "Could not update loan",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this loan?"
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:8085/loans/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast({ title: "Deleted", description: `Loan ${id} deleted` });
        fetchLoans();
      } else throw new Error();
    } catch {
      toast({
        title: "Error",
        description: "Could not delete loan",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <DollarSign className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Loans</h2>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Loan</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Loan</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {["duration", "interestRate", "loanAmount", "loanType"].map(
                (field) => (
                  <div key={field}>
                    <Label>{field}</Label>
                    <Input
                      type="text"
                      value={(newLoan as any)[field]}
                      onChange={(e) =>
                        setNewLoan({ ...newLoan, [field]: e.target.value })
                      }
                    />
                  </div>
                )
              )}
              <Label>Status</Label>
              <select
                className="w-full p-2 rounded-md bg-background text-foreground border"
                value={newLoan.status}
                onChange={(e) =>
                  setNewLoan({ ...newLoan, status: e.target.value })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
              </select>
              <Label>Account No</Label>
              <Input
                type="number"
                value={newLoan.account.accNo}
                onChange={(e) =>
                  setNewLoan({ ...newLoan, account: { accNo: e.target.value } })
                }
              />
              <Label>Branch ID</Label>
              <Input
                type="number"
                value={newLoan.branch.branchId}
                onChange={(e) =>
                  setNewLoan({
                    ...newLoan,
                    branch: { branchId: e.target.value },
                  })
                }
              />
              <Label>Customer ID</Label>
              <Input
                type="number"
                value={newLoan.customer.customerId}
                onChange={(e) =>
                  setNewLoan({
                    ...newLoan,
                    customer: { customerId: e.target.value },
                  })
                }
              />
              <Button onClick={handleAddLoan}>Add Loan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-card border-border rounded-lg shadow-sm">
        <CardContent className="p-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer ID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loans.map((loan: any) => (
                <TableRow key={loan.loanId}>
                  <TableCell>{loan.customerId}</TableCell>
                  <TableCell>${loan.loanAmount}</TableCell>
                  <TableCell>{loan.loanType}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        loan.status === "Completed"
                          ? "bg-success/10 text-success"
                          : loan.status === "Pending"
                          ? "bg-warning/10 text-warning"
                          : "bg-muted"
                      }`}
                    >
                      {loan.status}
                    </span>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(loan)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(loan.loanId)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-card max-h-[80vh] overflow-y-auto ">
          <DialogHeader>
            <DialogTitle>Edit Loan</DialogTitle>
          </DialogHeader>
          {editLoan && (
            <div className="space-y-4">
              <Label>Loan Amount</Label>
              <Input
                value={editLoan.loanAmount}
                onChange={(e) =>
                  setEditLoan({ ...editLoan, loanAmount: e.target.value })
                }
              />
              <Label>Interest Rate</Label>
              <Input
                value={editLoan.interestRate}
                onChange={(e) =>
                  setEditLoan({ ...editLoan, interestRate: e.target.value })
                }
              />
              <Label>Duration</Label>
              <Input
                value={editLoan.duration}
                onChange={(e) =>
                  setEditLoan({ ...editLoan, duration: e.target.value })
                }
              />
              <Label>Loan Type</Label>
              <Input
                value={editLoan.loanType}
                onChange={(e) =>
                  setEditLoan({ ...editLoan, loanType: e.target.value })
                }
              />
              <Label>Status</Label>
              <select
                className="w-full p-2 rounded-md bg-background text-foreground border"
                value={editLoan.status}
                onChange={(e) =>
                  setEditLoan({ ...editLoan, status: e.target.value })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
              </select>

              <Label>Account No</Label>
              <Input
                type="number"
                value={editLoan.accNo || ""}
                onChange={(e) =>
                  setEditLoan({
                    ...editLoan,
                    account: { accNo: e.target.value },
                  })
                }
              />

              <Label>Branch ID</Label>
              <Input
                type="number"
                value={editLoan.branchId || ""}
                onChange={(e) =>
                  setEditLoan({
                    ...editLoan,
                    branch: { branchId: e.target.value },
                  })
                }
              />

              <Label>Customer ID</Label>
              <Input
                type="number"
                value={editLoan.customerId || ""}
                onChange={(e) =>
                  setEditLoan({
                    ...editLoan,
                    customer: { customerId: e.target.value },
                  })
                }
              />
              <Button onClick={handleUpdateLoan} className="w-full">
                Update Loan
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminLoans;
