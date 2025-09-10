
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from 'react';
import type { CartItem } from '../page';
import { X } from "lucide-react";

interface KeypadProps {
    selectedItem: CartItem | null;
    onUpdateItem: (id: string, updates: Partial<CartItem>) => void;
    onRemoveItem: (id: string) => void;
}

type ActiveInput = 'qty' | 'discount';

export function Keypad({ selectedItem, onUpdateItem, onRemoveItem }: KeypadProps) {
    const [inputValue, setInputValue] = useState('');
    const [activeInput, setActiveInput] = useState<ActiveInput>('qty');
    const [isPopoverOpen, setPopoverOpen] = useState(false);


    useEffect(() => {
        if (selectedItem) {
            setInputValue(activeInput === 'qty' ? selectedItem.quantity.toString() : selectedItem.discount.toString());
        } else {
            setInputValue('');
        }
    }, [selectedItem, activeInput]);

    const handleInput = (value: string) => {
        setInputValue(prev => {
            if(prev === '0' && value !== '.') return value;
            return prev + value;
        });
    };

    const handleClear = () => setInputValue('');
    const handleBackspace = () => setInputValue(prev => prev.slice(0, -1));

    const applyChange = (value: string) => {
        if (!selectedItem) return;
        const numericValue = parseFloat(value);
        if (isNaN(numericValue)) return;

        if (activeInput === 'qty') {
            const newQuantity = Math.min(Math.max(0, numericValue), selectedItem.stock);
            if(newQuantity === 0) {
                 onRemoveItem(selectedItem.id);
            } else {
                onUpdateItem(selectedItem.id, { quantity: newQuantity });
            }
        } else {
            onUpdateItem(selectedItem.id, { discount: Math.max(0, numericValue) });
            setPopoverOpen(false); // Close popover after setting discount
        }
    };
    
    const handleDiscountPopoverSubmit = () => {
        applyChange(inputValue);
        setPopoverOpen(false);
    }

    const keypadButtons = [
        '1', '2', '3', 
        '4', '5', '6', 
        '7', '8', '9', 
        'C', '0'
    ];

    const handleButtonClick = (btn: string) => {
        if (!selectedItem) return;

        if (btn === 'C') {
            handleClear();
            return;
        }
        
        let newInputValue = inputValue;
        if(document.activeElement?.tagName === "INPUT"){
           newInputValue = btn;
           (document.activeElement as HTMLInputElement).blur();
        } else {
           newInputValue += btn;
        }

        const numericValue = parseInt(newInputValue, 10);
        if(!isNaN(numericValue)){
            if (activeInput === 'qty') {
                const newQuantity = Math.min(Math.max(1, numericValue), selectedItem.stock);
                onUpdateItem(selectedItem.id, { quantity: newQuantity });
                setInputValue(newQuantity.toString());
            } else {
                setInputValue(newInputValue);
            }
        }
    }
    
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if(!selectedItem) return;
            
            if (event.key >= '0' && event.key <= '9') {
                handleButtonClick(event.key);
            } else if (event.key === 'Backspace') {
                handleBackspace();
                const newQuantity = Math.max(1, parseInt(inputValue.slice(0, -1), 10) || 1);
                 if (activeInput === 'qty') {
                    onUpdateItem(selectedItem.id, { quantity: newQuantity });
                 }
            } else if (event.key === 'Enter') {
                applyChange(inputValue);
            } else if (event.key.toLowerCase() === 'c') {
                handleClear();
                 if (activeInput === 'qty') {
                    onUpdateItem(selectedItem.id, { quantity: 1 });
                 }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedItem, inputValue, activeInput]);
    

    return (
        <div className="grid grid-cols-4 gap-2">
             <Button variant={activeInput === 'qty' ? 'default' : 'outline'} onClick={() => setActiveInput('qty')} className="col-span-2" disabled={!selectedItem}>
                Qty
            </Button>
            <Popover open={isPopoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger asChild>
                    <Button variant={activeInput === 'discount' ? 'default' : 'outline'} onClick={() => setActiveInput('discount')} className="col-span-2" disabled={!selectedItem}>
                        Discount (%)
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-4" align="end">
                    <div className="grid gap-4">
                        <div className="space-y-2">
                            <h4 className="font-medium leading-none">Set Discount</h4>
                            <p className="text-sm text-muted-foreground">
                                Enter a discount percentage for {selectedItem?.name}.
                            </p>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="discount">Discount (%)</Label>
                            <Input id="discount" type="number" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="e.g. 10" />
                        </div>
                        <Button onClick={handleDiscountPopoverSubmit}>Apply Discount</Button>
                    </div>
                </PopoverContent>
            </Popover>

            {keypadButtons.map((btn) => (
                <Button key={btn} variant="outline" onClick={() => handleButtonClick(btn)} disabled={!selectedItem}>
                    {btn}
                </Button>
            ))}
             <Button variant="outline" onClick={handleBackspace} disabled={!selectedItem}>
                <X className="h-4 w-4" />
            </Button>
        </div>
    );
}
