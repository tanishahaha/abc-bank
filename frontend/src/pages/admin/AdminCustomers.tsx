import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { CreditCard, Plus } from 'lucide-react';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({
    customerName: '',
    customerAddress: '',
    customerPhno: '',
    customerType: '',
    account: { accNo: '' },
  });

  const [editCustomer, setEditCustomer] = useState<any | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [searchId, setSearchId] = useState('');
  const [isDialogOpen,setIsDialogOpen]=useState(false);

  const fetchCustomers = async () => {
    try {
      const response = await fetch('http://localhost:8085/customers');
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to fetch customers', variant: 'destructive' });
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAddCustomer = async () => {
    try {
      const response = await fetch('http://localhost:8085/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCustomer),
      });

      if (response.ok) {
        toast({ title: 'Success', description: 'Customer added' });
        setNewCustomer({ customerName: '', customerAddress: '', customerPhno: '', customerType: '', account: { accNo: '' } });
        fetchCustomers();
        setIsDialogOpen(false);
      } else {
        throw new Error();
      }
    } catch {
      toast({ title: 'Error', description: 'Could not add customer', variant: 'destructive' });
    }
  };

  const handleEdit = (customer: any) => {
    setEditCustomer({ ...customer });
    setIsEditDialogOpen(true);
  };

  const handleUpdateCustomer = async () => {
    try {
      const response = await fetch(`http://localhost:8085/customers/${editCustomer.customerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editCustomer),
      });

      if (response.ok) {
        toast({ title: 'Updated', description: 'Customer updated successfully' });
        setIsEditDialogOpen(false);
        setEditCustomer(null);
        fetchCustomers();
      } else {
        throw new Error();
      }
    } catch {
      toast({ title: 'Error', description: 'Could not update customer', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm('Are you sure you want to delete this customer?');
    if (!confirmed) return;

    try {
      const response = await fetch(`http://localhost:8085/customers/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast({ title: 'Deleted', description: `Customer id:${id} deleted.` });
        setCustomers(customers.filter(cust => cust.customerId !== id));
      } else {
        throw new Error();
      }
    } catch {
      toast({ title: 'Error', description: 'Could not delete customer', variant: 'destructive' });
    }
  };

  const filteredCustomers = searchId
    ? customers.filter(cust => cust.customerId.toString().includes(searchId))
    : customers;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <CreditCard className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Customers</h2>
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
                <span>Add Customer</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border rounded-lg shadow-lg">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Add New Customer</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Label>Name</Label>
                <Input value={newCustomer.customerName} onChange={(e) => setNewCustomer({ ...newCustomer, customerName: e.target.value })} />

                <Label>Address</Label>
                <Input value={newCustomer.customerAddress} onChange={(e) => setNewCustomer({ ...newCustomer, customerAddress: e.target.value })} />

                <Label>Phone</Label>
                <Input value={newCustomer.customerPhno} onChange={(e) => setNewCustomer({ ...newCustomer, customerPhno: e.target.value })} />

                <Label>Type</Label>
                <Input value={newCustomer.customerType} onChange={(e) => setNewCustomer({ ...newCustomer, customerType: e.target.value })} />

                <Label>Account Number</Label>
                <Input type="number" value={newCustomer.account.accNo} onChange={(e) => setNewCustomer({ ...newCustomer, account: { accNo: e.target.value } })} />

                <Button onClick={handleAddCustomer} className="w-full">Add Customer</Button>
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
                <TableHead>Address</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Account No</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((cust) => (
                <TableRow key={cust.customerId}>
                  <TableCell>{cust.customerId}</TableCell>
                  <TableCell>{cust.customerName}</TableCell>
                  <TableCell>{cust.customerAddress}</TableCell>
                  <TableCell>{cust.customerPhno}</TableCell>
                  <TableCell>{cust.customerType}</TableCell>
                  <TableCell>{cust.accNo}</TableCell>
                  <TableCell className="flex space-x-2">
                    <Button variant="outline" onClick={() => handleEdit(cust)}>Edit</Button>
                    <Button variant="destructive" onClick={() => handleDelete(cust.customerId)}>Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-card border-border rounded-lg shadow-lg">
          <DialogHeader>
            <DialogTitle>Edit Customer</DialogTitle>
          </DialogHeader>
          {editCustomer && (
            <div className="space-y-4">
              <Label>Name</Label>
              <Input value={editCustomer.customerName} onChange={(e) => setEditCustomer({ ...editCustomer, customerName: e.target.value })} />

              <Label>Address</Label>
              <Input value={editCustomer.customerAddress} onChange={(e) => setEditCustomer({ ...editCustomer, customerAddress: e.target.value })} />

              <Label>Phone</Label>
              <Input value={editCustomer.customerPhno} onChange={(e) => setEditCustomer({ ...editCustomer, customerPhno: e.target.value })} />

              <Label>Type</Label>
              <Input value={editCustomer.customerType} onChange={(e) => setEditCustomer({ ...editCustomer, customerType: e.target.value })} />

              <Label>Account Number</Label>
              <Input type="number" value={editCustomer.accNo || ''} onChange={(e) => setEditCustomer({ ...editCustomer, account: { accNo: parseInt(e.target.value) } })} />

              <Button onClick={handleUpdateCustomer} className="w-full">Update</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCustomers;
