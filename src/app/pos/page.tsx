
"use client";

import { useState, useEffect } from "react";
import { getProducts, processSale } from "@/lib/firebase/services";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, ArrowLeft, Loader2, CreditCard, Landmark, Wallet } from "lucide-react";
import { ProductCard } from "./components/product-card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Keypad } from "./components/keypad";
import { useToast } from "@/hooks/use-toast";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  discount: number; // Discount is a percentage
  sku?: string;
};

export type LastInputMethod = 'productClick' | 'numpad' | 'keyboard';

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string | null;
  hint: string;
  stock: number;
  sku?: string;
};

export type PaymentMethod = 'Cash' | 'Card' | 'QRIS';


export default function PosPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessingSale, setIsProcessingSale] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCartItem, setSelectedCartItem] = useState<CartItem | null>(null);
  const [lastInputMethod, setLastInputMethod] = useState<LastInputMethod>('productClick');
  const [isCheckoutMode, setCheckoutMode] = useState(false);
  const [amountPaid, setAmountPaid] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const { toast } = useToast();

  const fetchProducts = async () => {
      setIsLoading(true);
      const fetchedProducts = await getProducts();
      setProducts(fetchedProducts as Product[]);
      setIsLoading(false);
    }

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === "All" || product.category === selectedCategory)
  );
    
  useEffect(() => {
    if (cart.length > 0 && !selectedCartItem) {
      setSelectedCartItem(cart[cart.length - 1]);
    } else if (cart.length === 0) {
      setSelectedCartItem(null);
      if(isCheckoutMode) {
        setCheckoutMode(false);
        setAmountPaid(0);
      }
    } else if (selectedCartItem) {
      const updatedSelectedItem = cart.find(item => item.id === selectedCartItem.id);
      if (!updatedSelectedItem) {
        setSelectedCartItem(cart.length > 0 ? cart[cart.length - 1] : null);
        if(cart.length > 0) setLastInputMethod('productClick');
      } else {
         setSelectedCartItem(updatedSelectedItem);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart, isCheckoutMode]);


  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0 || isCheckoutMode) return;
    const existingItem = cart.find((item) => item.id === product.id);
    let newItem: CartItem | undefined;

    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            const newCart = cart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
            setCart(newCart);
            newItem = newCart.find(item => item.id === product.id);
        } else {
            newItem = existingItem;
        }
    } else {
      const newItemData: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        stock: product.stock,
        discount: 0,
        sku: product.sku,
      };
      const newCart = [...cart, newItemData];
      setCart(newCart);
      newItem = newItemData;
    }
    
    if (newItem) {
        if (selectedCartItem?.id !== newItem.id) {
            setLastInputMethod('productClick');
        } else {
             setLastInputMethod('productClick');
        }
        setSelectedCartItem(newItem);
    }
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter((item) => item.id !== id));
  };
  
  const handleUpdateItem = (id: string, updates: Partial<CartItem>) => {
    setCart(prevCart => prevCart.map(item => item.id === id ? {...item, ...updates} : item))
  }
  
  const handleSelectItem = (item: CartItem) => {
     if(isCheckoutMode) return;
    if (selectedCartItem?.id !== item.id) {
      setLastInputMethod('productClick');
    }
    setSelectedCartItem(item);
  }

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalDiscount = cart.reduce(
    (acc, item) => acc + (item.price * item.quantity * item.discount) / 100,
    0
  );
  const total = subtotal - totalDiscount;
  const change = Math.max(0, amountPaid - total);

  const handleCheckoutToggle = () => {
    if (isCheckoutMode) {
      setCheckoutMode(false);
      setAmountPaid(0);
    } else if (cart.length > 0) {
      setCheckoutMode(true);
      setAmountPaid(0);
      setSelectedCartItem(null);
    }
  }
  
  const handleCompleteSale = async () => {
    setIsProcessingSale(true);
    const saleData = {
        cart,
        total,
        amountPaid,
        change,
        paymentMethod,
    };

    const result = await processSale(saleData);

    if (result.success) {
        toast({
            title: "Success",
            description: "Sale completed successfully.",
        });
        setCart([]);
        setCheckoutMode(false);
        setAmountPaid(0);
        fetchProducts(); // Refetch products to get updated stock
    } else {
        toast({
            title: "Error",
            description: result.message,
            variant: "destructive",
        });
    }
    setIsProcessingSale(false);
  }


  return (
    <div className="grid flex-1 grid-cols-12 gap-4 p-4 md:gap-8 md:p-8 h-screen overflow-hidden">
      <div className="col-span-12 md:col-span-7 lg:col-span-8 flex flex-col h-full">
        <Card className="flex flex-col flex-grow">
          <CardHeader>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  disabled={isCheckoutMode}
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={
                      selectedCategory === category ? "default" : "outline"
                    }
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                    disabled={isCheckoutMode}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto p-6 pt-0">
             {isLoading ? (
              <div className="col-span-full flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} onClick={() => handleAddToCart(product)}>
                  <ProductCard product={product} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
      <div className="col-span-12 md:col-span-5 lg:col-span-4 flex flex-col gap-4 h-full">
        <Card className="flex flex-col flex-grow">
          <CardHeader>
            <CardTitle>
                {isCheckoutMode ? "Payment" : "Register"}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-grow overflow-y-auto">
            {cart.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-center">Qty</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cart.map((item) => {
                    const itemTotal = item.price * item.quantity;
                    const itemDiscount = (itemTotal * item.discount) / 100;
                    return (
                        <TableRow 
                          key={item.id} 
                          onClick={() => handleSelectItem(item)}
                          className={`cursor-pointer ${!isCheckoutMode && selectedCartItem?.id === item.id ? 'bg-accent' : ''}`}
                        >
                          <TableCell className="font-medium text-xs pr-1">
                            <p>{item.name}</p>
                            {item.discount > 0 && (
                              <Badge variant="secondary" className="font-normal">
                                {item.discount}% off
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-center">{item.quantity}</TableCell>
                          <TableCell className="text-right">
                             <div>Rp {itemTotal.toLocaleString("id-ID")}</div>
                            {item.discount > 0 && (
                                <div className="text-xs text-destructive">
                                -Rp {itemDiscount.toLocaleString("id-ID", {minimumFractionDigits: 0, maximumFractionDigits: 0})}
                                </div>
                            )}
                          </TableCell>
                        </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center text-muted-foreground py-8 h-full flex items-center justify-center">
                <p>Your cart is empty.</p>
              </div>
            )}
          </CardContent>
          <div className="p-4 border-t">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rp {subtotal.toLocaleString("id-ID")}</span>
                </div>
                 <div className="flex justify-between text-destructive">
                  <span>Discount</span>
                  <span>-Rp {totalDiscount.toLocaleString("id-ID", {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>Rp {total.toLocaleString("id-ID", {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                </div>

                {isCheckoutMode && (
                    <>
                        <Separator />
                         <div className="flex justify-between items-center text-primary">
                            <span className="font-semibold">Payment Method</span>
                             <Badge variant="outline" className="text-base">{paymentMethod}</Badge>
                        </div>
                        <div className="flex justify-between text-primary">
                            <span className="font-semibold">Amount Paid</span>
                            <span>Rp {amountPaid.toLocaleString("id-ID")}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                            <span>Change</span>
                            <span>Rp {change.toLocaleString("id-ID")}</span>
                        </div>
                    </>
                )}
              </div>
            </div>
        </Card>
        
        {isCheckoutMode && (
             <Card>
                <CardContent className="p-2 grid grid-cols-3 gap-2">
                     <Button variant={paymentMethod === 'Cash' ? 'default' : 'outline'} onClick={() => setPaymentMethod('Cash')}>
                        <Wallet className="mr-2 h-4 w-4"/> Cash
                    </Button>
                     <Button variant={paymentMethod === 'Card' ? 'default' : 'outline'} onClick={() => setPaymentMethod('Card')}>
                        <CreditCard className="mr-2 h-4 w-4"/> Card
                    </Button>
                     <Button variant={paymentMethod === 'QRIS' ? 'default' : 'outline'} onClick={() => setPaymentMethod('QRIS')}>
                        <Landmark className="mr-2 h-4 w-4"/> QRIS
                    </Button>
                </CardContent>
            </Card>
        )}
        
        <Keypad 
          selectedItem={selectedCartItem}
          onUpdateItem={handleUpdateItem}
          onRemoveItem={handleRemoveFromCart}
          lastInputMethod={lastInputMethod}
          setLastInputMethod={setLastInputMethod}
          isDialogOpen={false}
          isCheckoutMode={isCheckoutMode}
          amountPaid={amountPaid}
          setAmountPaid={setAmountPaid}
          total={total}
        />
        
        {isCheckoutMode ? (
            <div className="flex gap-2">
                <Button variant="outline" className="w-1/4" onClick={handleCheckoutToggle}>
                    <ArrowLeft className="h-4 w-4 mr-2"/> Back
                </Button>
                <Button className="w-3/4" onClick={handleCompleteSale} disabled={amountPaid < total || isProcessingSale}>
                    {isProcessingSale && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Validate Payment
                </Button>
            </div>
        ): (
             <Button onClick={handleCheckoutToggle} disabled={cart.length === 0}>
                Checkout
            </Button>
        )}
      </div>
    </div>
  );
}

    