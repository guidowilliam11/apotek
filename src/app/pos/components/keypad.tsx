
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect, useRef } from 'react';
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
    const lastInputTime = useRef<number>(0);
    const inputRef = useRef<HTMLInputElement>(null);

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
        const currentTime = Date.now();
        const isQuickSuccession = (currentTime - lastInputTime.current) < 1000; // 1 second threshold
        lastInputTime.current = currentTime;

        const newInputValue = isQuickSuccession && inputValue !== '0' ? inputValue + value : value;
        
        setInputValue(newInputValue);
        applyChange(newInputValue);
    };

    const handleClear = () => {
        setInputValue('');
        applyChange('0');
        lastInputTime.current = 0;
    };
    
    const handleBackspace = () => {
        const newInputValue = inputValue.slice(0, -1);
        setInputValue(newInputValue);
        applyChange(newInputValue || '0');
        lastInputTime.current = 0;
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
        
        inputRef.current?.focus();
        handleInput(btn);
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
    
    const handleManualInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInputValue(value);
        applyChange(value);
        lastInputTime.current = 0; // Reset timer on manual change
    }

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
                ref={inputRef}
                value={inputValue} 
                onChange={handleManualInputChange}
                className="col-span-1 text-right"
                disabled={!selectedItem}
                placeholder={activeInput}
                onFocus={() => lastInputTime.current = 0}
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
