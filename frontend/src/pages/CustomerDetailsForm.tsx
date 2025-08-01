import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

interface Props {
  accountId: number;
  onCustomerCreated: (customerId: number) => void;
}

const CustomerDetailsForm: React.FC<Props> = ({
  accountId,
  onCustomerCreated,
}) => {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerPhno, setCustomerPhno] = useState("");
  const [customerType, setCustomerType] = useState("regular");
  const [loading, setLoading] = useState(false);

  const handleCreateCustomer = async () => {
    if (!customerName.trim() || /\d/.test(customerName)) {
      toast({
        title: "Invalid Name",
        description: "Customer name must not be empty or contain numbers.",
        variant: "destructive",
      });
      return;
    }

    if (!customerAddress.trim()) {
      toast({
        title: "Missing Address",
        description: "Customer address is required.",
        variant: "destructive",
      });
      return;
    }

    if (!/^\d{10}$/.test(customerPhno)) {
      toast({
        title: "Invalid Phone Number",
        description: "Phone number must be exactly 10 digits.",
        variant: "destructive",
      });
      return;
    }

    if (!["regular", "premium"].includes(customerType.toLowerCase())) {
      toast({
        title: "Invalid Customer Type",
        description: "Customer type must be 'regular' or 'premium'.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8085/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerAddress,
          customerPhno,
          customerType,
          account: { accNo: accountId },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        toast({
          title: "Customer Created",
          description: `Customer created successfully.`,
          variant: "default",
        });
        onCustomerCreated(data.customerId);
      } else {
        const error = await response.text();
        toast({
          title: "Failed to Create Customer",
          description: error,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong while creating customer.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-semibold text-center">
        Enter Customer Details
      </h2>

      <div className="space-y-2">
        <Label>Name</Label>
        <Input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer Name"
        />
      </div>

      <div className="space-y-2">
        <Label>Address</Label>
        <Input
          value={customerAddress}
          onChange={(e) => setCustomerAddress(e.target.value)}
          placeholder="Customer Address"
        />
      </div>

      <div className="space-y-2">
        <Label>Phone Number</Label>
        <Input
          value={customerPhno}
          onChange={(e) => setCustomerPhno(e.target.value)}
          placeholder="Customer Phone"
        />
      </div>

      <div className="space-y-2">
        <Label>Type</Label>
        <Input
          value={customerType}
          onChange={(e) => setCustomerType(e.target.value)}
          placeholder="Customer Type (e.g., regular, premium)"
        />
      </div>

      <Button
        disabled={loading}
        onClick={handleCreateCustomer}
        className="w-full"
      >
        {loading ? "Creating..." : "Submit Customer Details"}
      </Button>
    </div>
  );
};

export default CustomerDetailsForm;
