
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect, useRef } from 'react';
import type { CartItem, LastInputMethod } from '../page';
import { X } from "lucide-react";

export type InputMode = 'qty' | 'discount' | 'price';

interface KeypadProps {
    selectedItem: CartItem | null;
    onUpdateItem: (id: string, updates: Partial<CartItem>) => void;
    onRemoveItem: (id: string) => void;
    lastInputMethod: LastInputMethod;
    setLastInputMethod: (method: LastInputMethod) => void;
    isDialogOpen: boolean;
    isCheckoutMode: boolean;
    amountPaid: number;
    setAmountPaid: (amount: number) => void;
    total: number;
}

export function Keypad({ 
    selectedItem, 
    onUpdateItem, 
    onRemoveItem, 
    lastInputMethod, 
    setLastInputMethod, 
    isDialogOpen,
    isCheckoutMode,
    amountPaid,
    setAmountPaid,
    total
}: KeypadProps) {
    const [inputValue, setInputValue] = useState('');
    const [activeInput, setActiveInput] = useState<InputMode>('qty');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!isCheckoutMode && selectedItem) {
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
            }
        } else if (isCheckoutMode) {
             setInputValue(amountPaid.toString());
        }
        else {
            setInputValue('');
        }
    }, [selectedItem, activeInput, isCheckoutMode, amountPaid]);
    
    const handleInput = (value: string, method: LastInputMethod) => {
        const isReset = !isCheckoutMode && lastInputMethod === 'productClick' && (method === 'numpad' || method === 'keyboard');
        
        setInputValue(prev => {
            let newInputValue;
            if (isCheckoutMode) {
                 newInputValue = (prev === '0' ? value : prev + value);
            } else {
                 newInputValue = isReset ? value : (prev === '0' ? value : prev + value);
            }
            applyChange(newInputValue);
            return newInputValue;
        });
        
        if (method !== lastInputMethod) {
            setLastInputMethod(method);
        }
    };

    const handleClear = () => {
        const newInputValue = '0';
        setInputValue(newInputValue);
        applyChange(newInputValue);
        setLastInputMethod('numpad');
    };
    
    const handleBackspace = () => {
        setInputValue(prev => {
            const newInputValue = prev.length > 1 ? prev.slice(0, -1) : '0';
            applyChange(newInputValue);
            return newInputValue;
        });
        setLastInputMethod('numpad');
    };
    
    const applyChange = (value: string) => {
        let numericValue = parseInt(value, 10);
        if (isNaN(numericValue)) {
            numericValue = 0;
        };

        if (isCheckoutMode) {
            setAmountPaid(numericValue);
            return;
        }

        if (!selectedItem) return;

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
        if (!selectedItem && !isCheckoutMode) return;
        
        if (btn === 'C') {
            handleClear();
            return;
        }

        if (btn === 'X') {
            handleBackspace();
            return;
        }
        
        inputRef.current?.focus();
        handleInput(btn, 'numpad');
    }

    const handleQuickAdd = (amount: number) => {
        setAmountPaid(amountPaid + amount);
    }
    
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if(isDialogOpen || (!selectedItem && !isCheckoutMode) || (event.target as HTMLElement).tagName === 'INPUT') return;
            
            if (event.key >= '0' && event.key <= '9') {
                handleInput(event.key, 'keyboard');
            } else if (event.key === 'Backspace') {
                handleBackspace();
            } else if (event.key.toLowerCase() === 'c') {
                handleClear();
            } else if(!isCheckoutMode && event.key === 'q') {
                setActiveInput('qty');
            } else if(!isCheckoutMode && event.key === 'd') {
                setActiveInput('discount');
            } else if(!isCheckoutMode && event.key === 'p') {
                setActiveInput('price');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedItem, activeInput, onUpdateItem, onRemoveItem, lastInputMethod, isDialogOpen, isCheckoutMode, amountPaid]);
    
    const handleManualInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setLastInputMethod('keyboard');
        setInputValue(value);
        applyChange(value);
    }
    
    const keypadButtons = [
        '1', '2', '3',
        '4', '5', '6',
        '7', '8', '9',
        'C', '0', 'X'
    ];
    
    const quickAddButtons = [
        { label: "+1k", value: 1000 },
        { label: "+2k", value: 2000 },
        { label: "+5k", value: 5000 },
        { label: "+10k", value: 10000 },
        { label: "+20k", value: 20000 },
        { label: "+50k", value: 50000 },
        { label: "+100k", value: 100000 },
    ];


    if (isCheckoutMode) {
        return (
             <div className="grid grid-cols-4 gap-2">
                <div className="col-span-4 grid grid-cols-3 gap-2">
                    {keypadButtons.map((btn) => (
                        <Button 
                            key={btn} 
                            variant="outline" 
                            className="h-10 text-lg" 
                            onClick={() => handleButtonClick(btn)}
                        >
                            {btn === 'X' ? <X className="h-5 w-5" /> : btn}
                        </Button>
                    ))}
                </div>
                 <div className="col-span-4 grid grid-cols-4 gap-2">
                    {quickAddButtons.map((btn) => (
                        <Button key={btn.label} variant="outline" onClick={() => handleQuickAdd(btn.value)}>
                            {btn.label}
                        </Button>
                    ))}
                     <Button variant="outline" onClick={() => setAmountPaid(total)}>Exact</Button>
                 </div>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-4 gap-2">
            <Button variant={activeInput === 'qty' ? 'default' : 'outline'} onClick={() => setActiveInput('qty')} className="col-span-1" disabled={!selectedItem}>
                Qty
            </Button>
            <Button variant={activeInput === 'discount' ? 'default' : 'outline'} onClick={() => setActiveInput('discount')} className="col-span-1" disabled={!selectedItem}>
                Disc %
            </Button>
            <Button variant={activeInput === 'price' ? 'default' : 'outline'} onClick={() => setActiveInput('price')} className="col-span-1" disabled={!selectedItem}>
                Price
            </Button>
             <Input 
                ref={inputRef}
                value={inputValue} 
                onChange={handleManualInputChange}
                onFocus={() => setLastInputMethod('keyboard')}
                className="col-span-1 text-right"
                disabled={!selectedItem}
                placeholder={activeInput}
            />
            <div className="col-span-4 grid grid-cols-3 gap-2">
                {keypadButtons.map((btn) => (
                    <Button 
                        key={btn} 
                        variant="outline" 
                        className="h-12 text-lg" 
                        onClick={() => handleButtonClick(btn)} 
                        disabled={!selectedItem}
                    >
                        {btn === 'X' ? <X className="h-5 w-5" /> : btn}
                    </Button>
                ))}
            </div>
        </div>
    );
}
