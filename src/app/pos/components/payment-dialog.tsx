
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { PaymentNumpad } from "./payment-numpad";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

type PaymentMethod = "cash" | "qris" | "card" | "transfer" | "tempo";

interface PaymentDialogProps {
  total: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PaymentDialog({ total, open, onOpenChange }: PaymentDialogProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null
  );
  const [amountPaid, setAmountPaid] = useState(0);

  const change = Math.max(0, amountPaid - total);

  const handleSelectMethod = (method: PaymentMethod) => {
    setSelectedMethod(method);
    if (method === "cash") {
      setAmountPaid(0);
    } else {
      setAmountPaid(total);
    }
  };

  const handleReset = () => {
    setSelectedMethod(null);
    setAmountPaid(0);
  };
  
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      handleReset();
    }
    onOpenChange(isOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="w-full" disabled={total <= 0}>
          Checkout
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {!selectedMethod ? (
          <>
            <DialogHeader>
              <DialogTitle>Payment</DialogTitle>
              <DialogDescription>
                Select a payment method to complete the sale.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="flex justify-between items-center font-semibold">
                <span className="text-lg">Total Due:</span>
                <span className="text-2xl text-primary">
                  Rp{" "}
                  {total.toLocaleString("id-ID", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
              <RadioGroup
                onValueChange={(val) => handleSelectMethod(val as PaymentMethod)}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem
                    value="cash"
                    id="cash"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="cash"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Cash
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="qris"
                    id="qris"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="qris"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    QRIS
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="card"
                    id="card"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="card"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Card
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="transfer"
                    id="transfer"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="transfer"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Transfer
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="tempo"
                    id="tempo"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="tempo"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Tempo
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full" disabled>
                Complete Payment
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>
                <Button variant="ghost" size="sm" onClick={handleReset} className="mb-2">
                  &larr; Back
                </Button>
                <p className="capitalize">{selectedMethod} Payment</p>
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">Total Due</p>
                    <p className="text-4xl font-bold text-primary">Rp {total.toLocaleString("id-ID")}</p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="amount-paid">Amount Paid</Label>
                     <Input 
                        id="amount-paid"
                        value={`Rp ${amountPaid.toLocaleString("id-ID")}`} 
                        readOnly 
                        className="text-right text-lg h-12"
                    />
                </div>
              
              {selectedMethod === "cash" && (
                <PaymentNumpad
                  onInput={setAmountPaid}
                  currentValue={amountPaid}
                />
              )}

                <Separator />

                <div className="flex justify-between items-center font-semibold">
                    <span className="text-lg">Change</span>
                    <span className="text-2xl">Rp {change.toLocaleString("id-ID")}</span>
                </div>
            </div>
            <DialogFooter>
              <Button
                type="submit"
                className="w-full"
                disabled={amountPaid < total}
              >
                Validate Payment
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
