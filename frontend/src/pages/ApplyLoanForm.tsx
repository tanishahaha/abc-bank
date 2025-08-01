import React, { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";


import { useState } from "react";

export const ApplyLoanForm = ({ accNo, branchId, customerId, onSuccess }: any) => {
  const [loanData, setLoanData] = useState({
    loanType: "",
    loanAmount: "",
    interestRate: "",
    duration: "",
    status: "Pending",
  });

  const handleApplyLoan = async () => {
    if (!loanData.loanAmount || !loanData.loanType || !accNo || !branchId || !customerId) {
      toast({
        title: "Incomplete Details",
        description: "Please fill all fields before applying.",
        variant: "destructive",
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:8085/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...loanData,
          account: { accNo },
          branch: { branchId },
          customer: { customerId },
        }),
      });

      if (res.ok) {
        toast({ title: "Success", description: "Loan application submitted." });
        onSuccess?.();
        setLoanData({
          loanType: "",
          loanAmount: "",
          interestRate: "",
          duration: "",
          status: "Pending",
        });
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Error",
        description: "Could not apply for loan.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      <Label>Loan Type</Label>
      <Input
        value={loanData.loanType}
        onChange={(e) => setLoanData({ ...loanData, loanType: e.target.value })}
      />
      <Label>Amount</Label>
      <Input
        type="number"
        value={loanData.loanAmount}
        onChange={(e) => setLoanData({ ...loanData, loanAmount: e.target.value })}
      />
      <Label>Interest Rate</Label>
      <Input
        type="number"
        value={loanData.interestRate}
        onChange={(e) => setLoanData({ ...loanData, interestRate: e.target.value })}
      />
      <Label>Duration (months)</Label>
      <Input
        type="number"
        value={loanData.duration}
        onChange={(e) => setLoanData({ ...loanData, duration: e.target.value })}
      />
      <Button className="w-full" onClick={handleApplyLoan}>
        Submit Application
      </Button>
    </div>
  );
};
