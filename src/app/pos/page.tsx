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
import { Search, Plus, Minus } from "lucide-react";
import { ProductCard } from "./components/product-card";
import { PaymentDialog } from "./components/payment-dialog";
import { Separator } from "@/components/ui/separator";

export default function PosPage() {
  return (
    <div className="grid flex-1 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 md:gap-8 md:p-8">
      <div className="md:col-span-2 lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Point of Sale</CardTitle>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="w-full pl-8"
              />
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-center">Qty</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">
                    Paracetamol 500mg
                  </TableCell>
                  <TableCell className="flex items-center justify-center gap-1">
                    <Button variant="outline" size="icon" className="h-6 w-6">
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span>1</span>
                    <Button variant="outline" size="icon" className="h-6 w-6">
                      <Plus className="h-3 w-3" />
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">Rp 15.000</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Cough Syrup</TableCell>
                  <TableCell className="flex items-center justify-center gap-1">
                    <Button variant="outline" size="icon" className="h-6 w-6">
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span>2</span>
                    <Button variant="outline" size="icon" className="h-6 w-6">
                      <Plus className="h-3 w-3" />
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">Rp 50.000</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <Separator />
            <div className="space-y-2">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rp 65.000</span>
                </div>
                <div className="flex justify-between">
                    <span>Discount</span>
                    <span>-Rp 0</span>
                </div>
                <div className="flex justify-between">
                    <span>Tax (11%)</span>
                    <span>Rp 7.150</span>
                </div>
                <Separator />
                 <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>Rp 72.150</span>
                </div>
            </div>
          </CardContent>
          <CardFooter>
            <PaymentDialog />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
