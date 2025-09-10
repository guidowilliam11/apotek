
"use client";

import { useEffect, useState } from "react";
import { getInventory } from "@/lib/firebase/services";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { AddProductDialog } from "./components/add-product-dialog";
import { differenceInDays, parseISO } from 'date-fns';

type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  price: number;
  expiry: string;
};

type InventoryStatus = "In Stock" | "Low Stock" | "Out of Stock" | "Expiring Soon";

export default function InventoryPage() {
  const [inventoryData, setInventoryData] = useState<InventoryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchInventory = async () => {
    const data = await getInventory();
    setInventoryData(data as InventoryItem[]);
  };

  useEffect(() => {
    fetchInventory();
  }, []);
  
  const handleProductAdded = () => {
    fetchInventory();
  }

  const getStatus = (item: InventoryItem): InventoryStatus => {
    const today = new Date();
    const expiryDate = parseISO(item.expiry);
    const daysUntilExpiry = differenceInDays(expiryDate, today);

    if (item.stock === 0) {
      return "Out of Stock";
    }
    if (daysUntilExpiry <= 90 && daysUntilExpiry >= 0) {
      return "Expiring Soon";
    }
    if (item.stock <= 10) {
      return "Low Stock";
    }
    return "In Stock";
  };

  const getBadgeVariant = (status: InventoryStatus) => {
    switch (status) {
      case "In Stock":
        return "default";
      case "Low Stock":
        return "destructive";
      case "Out of Stock":
          return "outline";
      case "Expiring Soon":
        return "secondary";
      default:
        return "outline";
    }
  };
  
  const filteredInventory = inventoryData.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="grid gap-2">
            <CardTitle>Inventory</CardTitle>
            <CardDescription>
              Manage your products, track stock, and view expiry dates.
            </CardDescription>
          </div>
          <div className="flex w-full md:w-auto items-center gap-2 md:ml-auto">
            <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search products..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <AddProductDialog onProductAdded={handleProductAdded} />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((item) => {
                const status = getStatus(item);
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.sku}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>{item.stock}</TableCell>
                    <TableCell>Rp {item.price.toLocaleString("id-ID")}</TableCell>
                    <TableCell>
                      <Badge variant={getBadgeVariant(status)}>
                        {status}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.expiry}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
