import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface CustomerEditFormProps {
  customer: any;
  onClose: () => void;
  onSave: () => void;
}

const CustomerEditForm: React.FC<CustomerEditFormProps> = ({
  customer,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(customer.customerName || "");
  const [phone, setPhone] = useState(customer.customerPhno || "");
  const [address, setAddress] = useState(customer.customerAddress || "");
  const [type, setType] = useState(customer.customerType || "");

  const validateForm = () => {
    if (!name.trim()) {
      toast({ title: "Validation Error", description: "Name is required", variant: "destructive" });
      return false;
    }

    if (!/^[a-zA-Z\s]+$/.test(name)) {
      toast({ title: "Validation Error", description: "Name must contain only letters", variant: "destructive" });
      return false;
    }

    if (!/^\d{10}$/.test(phone)) {
      toast({ title: "Validation Error", description: "Phone must be 10 digits", variant: "destructive" });
      return false;
    }

    if (!address.trim()) {
      toast({ title: "Validation Error", description: "Address is required", variant: "destructive" });
      return false;
    }

    if (!type) {
      toast({ title: "Validation Error", description: "Customer type is required", variant: "destructive" });
      return false;
    }

    return true;
  };


  const handleUpdateCustomer = async () => {
    if (!validateForm()) return;

    const updatedCustomer = {
      ...customer,
      customerName: name,
      customerPhno: phone,
      customerAddress: address,
      customerType: type,
    };

    try {
      const response = await fetch(
        `http://localhost:8085/customers/${customer.customerId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedCustomer),
        }
      );

      if (response.ok) {
        toast({
          title: "Success",
          description: "Customer updated successfully",
        });
        onSave();
        onClose();
      } else {
        throw new Error();
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to update customer",
        variant: "destructive",
      });
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleUpdateCustomer();
      }}
      className="space-y-4"
    >
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="type">Customer Type</Label>
        <Select
          value={type}
          onValueChange={(value) => setType(value)}
          required
        >
          <SelectTrigger id="type">
            <SelectValue placeholder="Select Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Savings">Savings</SelectItem>
            <SelectItem value="Current">Current</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end space-x-2 pt-2">
        <Button variant="outline" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
};

export default CustomerEditForm;
