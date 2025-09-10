
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from 'react';
import type { CartItem } from '../page';
import { X } from "lucide-react";

interface KeypadProps {
    selectedItem: CartItem | null;
    onUpdateItem: (id: string, updates: Partial<CartItem>) => void;
    onRemoveItem: (id: string) => void;
}

type ActiveInput = 'qty' | 'discount' | 'price';

export function Keypad({ selectedItem, onUpdateItem, onRemoveItem }: KeypadProps) {
    const [inputValue, setInputValue] = useState('');
    const [activeInput, setActiveInput] = useState<ActiveInput>('qty');

    useEffect(() => {
        if (selectedItem) {
            switch (activeInput) {
                case 'qty':
                    setInputValue(selectedItem.quantity.toString());
                    break;
                case 'discount':
                    setInputValue(selectedItem.discount.toString());
                    break;
                case 'price':
                    setInputValue(selectedItem.price.toString());
                    break;
                default:
                    setInputValue('');
            }
        } else {
            setInputValue('');
        }
    }, [selectedItem, activeInput]);
    
    const handleInput = (value: string) => {
        const newInputValue = inputValue + value;
        setInputValue(newInputValue);
        applyChange(newInputValue);
    };

    const handleClear = () => {
        setInputValue('');
        applyChange('0');
    };
    
    const handleBackspace = () => {
        const newInputValue = inputValue.slice(0, -1);
        setInputValue(newInputValue);
        applyChange(newInputValue || '0');
    };
    
    const applyChange = (value: string) => {
        if (!selectedItem) return;
        const numericValue = parseInt(value, 10);
        if (isNaN(numericValue)) return;

        switch (activeInput) {
            case 'qty':
                const newQuantity = Math.min(Math.max(0, numericValue), selectedItem.stock);
                if (newQuantity === 0) {
                    onRemoveItem(selectedItem.id);
                } else {
                    onUpdateItem(selectedItem.id, { quantity: newQuantity });
                }
                break;
            case 'discount':
                onUpdateItem(selectedItem.id, { discount: Math.max(0, Math.min(100, numericValue)) });
                break;
            case 'price':
                 onUpdateItem(selectedItem.id, { price: Math.max(0, numericValue) });
                break;
        }
    };
    
    const handleButtonClick = (btn: string) => {
        if (!selectedItem) return;
        
        if (btn === 'C') {
            handleClear();
            return;
        }
        
        // Always start with a new number if an input is focused, or append otherwise
        let newInputValue = (document.activeElement?.tagName === "INPUT" || inputValue === "0") ? btn : inputValue + btn;
        
        if(document.activeElement?.tagName === "INPUT"){
           (document.activeElement as HTMLInputElement).blur();
        }

        setInputValue(newInputValue);
        applyChange(newInputValue);
    }
    
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if(!selectedItem || (event.target as HTMLElement).tagName === 'INPUT') return;
            
            if (event.key >= '0' && event.key <= '9') {
                handleInput(event.key);
            } else if (event.key === 'Backspace') {
                handleBackspace();
            } else if (event.key.toLowerCase() === 'c') {
                handleClear();
            } else if(event.key === 'q') {
                setActiveInput('qty');
            } else if(event.key === 'd') {
                setActiveInput('discount');
            } else if(event.key === 'p') {
                setActiveInput('price');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedItem, inputValue, activeInput, onUpdateItem, onRemoveItem]);
    

    return (
        <div className="grid grid-cols-4 gap-2">
            <Button variant={activeInput === 'qty' ? 'default' : 'outline'} onClick={() => setActiveInput('qty')} className="col-span-1" disabled={!selectedItem}>
                Qty
            </Button>
            <Button variant={activeInput === 'discount' ? 'default' : 'outline'} onClick={() => setActiveInput('discount')} className="col-span-1" disabled={!selectedItem}>
                Disc
            </Button>
            <Button variant={activeInput === 'price' ? 'default' : 'outline'} onClick={() => setActiveInput('price')} className="col-span-1" disabled={!selectedItem}>
                Price
            </Button>
             <Input 
                value={inputValue} 
                onChange={(e) => {
                    setInputValue(e.target.value);
                    applyChange(e.target.value);
                }}
                className="col-span-1 text-right"
                disabled={!selectedItem}
                placeholder={activeInput}
            />

            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0'].map((btn) => (
                <Button key={btn} variant="outline" className="h-12 text-lg" onClick={() => handleButtonClick(btn)} disabled={!selectedItem}>
                    {btn}
                </Button>
            ))}
             <Button variant="outline" className="h-12" onClick={handleBackspace} disabled={!selectedItem}>
                <X className="h-5 w-5" />
            </Button>
        </div>
    );
}
