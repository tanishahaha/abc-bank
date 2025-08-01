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
import { Building2, Plus } from "lucide-react";

const AdminBranches = () => {
  const [newBranch, setNewBranch] = useState({
    branchName: "",
    branchLoc: "",
    bank: { bankId: 1 },
  });

  const [branches, setBranches] = useState([]);
  const [editBranch, setEditBranch] = useState<any | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);


  const handleEdit = (branch: any) => {
    setEditBranch({ ...branch });
    setIsEditDialogOpen(true);
  };

  const handleDelete = async (branchId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this branch?"
    );
    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:8085/branches/${branchId}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        toast({
          title: "Branch Deleted",
          description: `Branch with ID ${branchId} deleted successfully.`,
        });
        setBranches(branches.filter((branch) => branch.branchId !== branchId));
      } else {
        toast({
          title: "Delete Failed",
          description: "Unable to delete branch.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Network error while deleting branch.",
        variant: "destructive",
      });
    }
  };

  const handleUpdateBranch = async () => {
    try {
      const response = await fetch(
        `http://localhost:8085/branches/${editBranch.branchId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editBranch),
        }
      );

      if (response.ok) {
        const updated = await response.json();
        toast({
          title: "Branch Updated",
          description: `${updated.branchName} updated successfully.`,
        });
        setBranches(
          branches.map((b) => (b.branchId === updated.branchId ? updated : b))
        );
        setIsEditDialogOpen(false);
        setEditBranch(null);
      } else {
        toast({
          title: "Update Failed",
          description: "Something went wrong while updating.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Network error while updating branch.",
        variant: "destructive",
      });
    }
  };

  const handleAddBranch = async () => {
    try {
      const response = await fetch("http://localhost:8085/branches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBranch),
      });

      if (response.ok) {
        toast({
          title: "Branch Added",
          description: `${newBranch.branchName} has been added successfully.`,
        });
        setNewBranch({ branchName: "", branchLoc: "", bank: { bankId: 1 } });
        const data = await fetch("http://localhost:8085/branches").then((res) =>
          res.json()
        );
        setBranches(data);
        setIsAddDialogOpen(false);
      } else {
        toast({
          title: "Failed",
          description: "Something went wrong while adding the branch.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Network error while adding the branch.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetch("http://localhost:8085/branches")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched branches:", data);
        setBranches(data);
      })
      .catch((err) => {
        console.error("Error fetching branches:", err);
        toast({
          title: "Error",
          description: "Failed to fetch branches.",
          variant: "destructive",
        });
      });
  }, []);

  const filteredBranches = searchId
    ? branches.filter((b) => b.branchId.toString().includes(searchId))
    : branches;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Building2 className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Branches</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Search by Branch ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-48 bg-input text-foreground border-border rounded-lg"
          />
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2 rounded-lg shadow-sm">
                <Plus className="h-4 w-4" />
                <span>Add Branch</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border rounded-lg shadow-lg">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">
                  Add New Branch
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="branch-name">Branch Name</Label>
                  <Input
                    id="branch-name"
                    value={newBranch.branchName}
                    onChange={(e) =>
                      setNewBranch({ ...newBranch, branchName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="branch-loc">Location</Label>
                  <Input
                    id="branch-loc"
                    value={newBranch.branchLoc}
                    onChange={(e) =>
                      setNewBranch({ ...newBranch, branchLoc: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="bank-id">Bank ID</Label>
                  <Input
                    id="bank-id"
                    type="number"
                    value={newBranch.bank.bankId}
                    onChange={(e) =>
                      setNewBranch({
                        ...newBranch,
                        bank: { bankId: parseInt(e.target.value) },
                      })
                    }
                  />
                </div>
                <Button onClick={handleAddBranch} className="w-full">
                  Add Branch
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
                <TableHead>Branch Id</TableHead>
                <TableHead>Branch Name</TableHead>
                <TableHead>Branch Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBranches.map((branch) => (
                <TableRow key={branch.branchId}>
                  <TableCell>{branch.branchId}</TableCell>
                  <TableCell>{branch.branchName}</TableCell>
                  <TableCell>{branch.branchLoc}</TableCell>
                  <TableCell className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => handleEdit(branch)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(branch.branchId)}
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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-card border-border rounded-lg shadow-lg">
          <DialogHeader>
            <DialogTitle>Edit Branch</DialogTitle>
          </DialogHeader>
          {editBranch && (
            <div className="space-y-4">
              <Label htmlFor="edit-branch-name">Branch Name</Label>
              <Input
                id="edit-branch-name"
                value={editBranch.branchName}
                onChange={(e) =>
                  setEditBranch({ ...editBranch, branchName: e.target.value })
                }
              />
              <Label htmlFor="edit-branch-loc">Location</Label>
              <Input
                id="edit-branch-loc"
                value={editBranch.branchLoc}
                onChange={(e) =>
                  setEditBranch({ ...editBranch, branchLoc: e.target.value })
                }
              />

              <Label htmlFor="edit-bank-id">Bank ID</Label>
              <Input
                id="edit-bank-id"
                type="number"
                value={editBranch.bankId || ""}
                onChange={(e) =>
                  setEditBranch({
                    ...editBranch,
                    bank: { bankId: parseInt(e.target.value) },
                  })
                }
              />
              <Button onClick={handleUpdateBranch} className="w-full">
                Update Branch
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminBranches;
