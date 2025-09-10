"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Search, Plus, Minus, X } from "lucide-react";
import { ProductCard } from "./components/product-card";
import { PaymentDialog } from "./components/payment-dialog";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
};

export default function PosPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [discount, setDiscount] = useState(0);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === "All" || product.category === selectedCategory)
  );

  const handleAddToCart = (product: typeof products[0]) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(
          cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        );
      }
    } else {
      if (product.stock > 0) {
        setCart([
          ...cart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            stock: product.stock,
          },
        ]);
      }
    }
  };

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    const itemInCart = cart.find(item => item.id === id);
    if (itemInCart) {
        if (newQuantity > 0 && newQuantity <= itemInCart.stock) {
            setCart(
                cart.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
            );
        } else if (newQuantity === 0) {
            setCart(cart.filter((item) => item.id !== id));
        }
    }
  };
  
  const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value.replace(/[^0-9]/g, ''));
    setDiscount(value);
  }

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.11;
  const total = subtotal + tax - discount;

  return (
    <div className="grid flex-1 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 md:gap-8 md:p-8">
      <div className="md:col-span-2 lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Point of Sale</CardTitle>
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
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} onClick={() => handleAddToCart(product)}>
                <ProductCard product={product} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-1 lg:col-span-1">
        <Card className="sticky top-4">
          <CardHeader>
            <CardTitle>Cart</CardTitle>
            <CardDescription>Review items before checkout.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {cart.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-center">Qty</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cart.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium text-xs pr-1">
                        {item.name}
                      </TableCell>
                      <TableCell className="flex items-center justify-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span>{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                           disabled={item.quantity >= item.stock}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
                <div className="text-center text-muted-foreground py-8">
                    Your cart is empty.
                </div>
            )}
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Discount</span>
                <div className="flex items-center gap-1 w-32">
                  <span className="text-xs">Rp</span>
                  <Input 
                    type="text" 
                    value={discount.toLocaleString('id-ID')}
                    onChange={handleDiscountChange}
                    className="h-8 text-right"
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <span>Tax (11%)</span>
                <span>Rp {tax.toLocaleString("id-ID", {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>Rp {total.toLocaleString("id-ID", {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <PaymentDialog total={total} />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
