"use client";

import { useState, useEffect } from "react";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { Search } from "lucide-react";
import { ProductCard } from "./components/product-card";
import { PaymentDialog } from "./components/payment-dialog";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Keypad } from "./components/keypad";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  discount: number; // Discount is a percentage
};

export default function PosPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCartItem, setSelectedCartItem] = useState<CartItem | null>(null);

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
    } else if (selectedCartItem) {
      const updatedSelectedItem = cart.find(item => item.id === selectedCartItem.id);
      setSelectedCartItem(updatedSelectedItem || null);
    }
  }, [cart, selectedCartItem]);


  const handleAddToCart = (product: typeof products[0]) => {
    if (product.stock <= 0) return;
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        const newCart = cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        setCart(newCart);
        setSelectedCartItem(newCart.find(item => item.id === product.id)!);
      }
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        stock: product.stock,
        discount: 0,
      };
      const newCart = [...cart, newItem];
      setCart(newCart);
      setSelectedCartItem(newItem);
    }
  };

  const handleRemoveFromCart = (id: string) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    if (selectedCartItem?.id === id) {
      setSelectedCartItem(newCart.length > 0 ? newCart[newCart.length - 1] : null);
    }
  };
  
  const handleUpdateItem = (id: string, updates: Partial<CartItem>) => {
    setCart(cart.map(item => item.id === id ? {...item, ...updates} : item))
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

  return (
    <div className="grid flex-1 grid-cols-12 gap-4 p-4 md:gap-8 md:p-8 h-screen overflow-hidden">
      {/* Product Selection Area */}
      <div className="col-span-12 md:col-span-7 lg:col-span-8 flex flex-col">
        <Card className="flex-grow flex flex-col">
          <CardHeader>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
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
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 overflow-y-auto flex-grow">
            {filteredProducts.map((product) => (
              <div key={product.id} onClick={() => handleAddToCart(product)}>
                <ProductCard product={product} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Cart and Keypad Area */}
      <div className="col-span-12 md:col-span-5 lg:col-span-4 flex flex-col gap-4">
        <Card className="flex flex-col flex-grow">
          <CardHeader>
            <CardTitle>Register</CardTitle>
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
                  {cart.map((item) => (
                    <TableRow 
                      key={item.id} 
                      onClick={() => setSelectedCartItem(item)}
                      className={`cursor-pointer ${selectedCartItem?.id === item.id ? 'bg-accent' : ''}`}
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
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </TableCell>
                    </TableRow>
                  ))}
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
              </div>
            </div>
        </Card>
        
        <Keypad 
          selectedItem={selectedCartItem}
          onUpdateItem={handleUpdateItem}
          onRemoveItem={handleRemoveFromCart}
        />
        
        <PaymentDialog total={total} />
      </div>
    </div>
  );
}
