
"use client";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

interface PaymentNumpadProps {
  onInput: (value: number) => void;
  currentValue: number;
}

export function PaymentNumpad({ onInput, currentValue }: PaymentNumpadProps) {
  const [internalValue, setInternalValue] = useState(
    currentValue.toString()
  );

  useEffect(() => {
    setInternalValue(currentValue.toString());
  }, [currentValue]);

  const handleInput = (char: string) => {
    let newValue;
    if (internalValue === "0") {
      newValue = char;
    } else {
      newValue = internalValue + char;
    }
    setInternalValue(newValue);
    onInput(parseInt(newValue, 10));
  };

  const handleClear = () => {
    const newValue = "0";
    setInternalValue(newValue);
    onInput(parseInt(newValue, 10));
  };

  const handleBackspace = () => {
    const newValue =
      internalValue.length > 1 ? internalValue.slice(0, -1) : "0";
    setInternalValue(newValue);
    onInput(parseInt(newValue, 10));
  };

  const handleQuickAdd = (amount: number) => {
    const newValue = (parseInt(internalValue, 10) + amount).toString();
    setInternalValue(newValue);
    onInput(parseInt(newValue, 10));
  };

  const keypadButtons = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "C", "0", "X",
  ];
  
  const quickAddButtons = [10000, 50000, 100000];

  return (
    <div className="grid grid-cols-4 gap-2">
      <div className="col-span-3 grid grid-cols-3 gap-2">
        {keypadButtons.map((btn) => (
          <Button
            key={btn}
            variant="outline"
            className="h-12 text-lg"
            onClick={() => {
              if (btn === "C") handleClear();
              else if (btn === "X") handleBackspace();
              else handleInput(btn);
            }}
          >
            {btn === "X" ? <X className="h-5 w-5" /> : btn}
          </Button>
        ))}
      </div>
      <div className="col-span-1 grid grid-rows-3 gap-2">
        {quickAddButtons.map((amount) => (
          <Button
            key={amount}
            variant="outline"
            className="h-full"
            onClick={() => handleQuickAdd(amount)}
          >
            +{amount/1000}k
          </Button>
        ))}
      </div>
    </div>
  );
}

