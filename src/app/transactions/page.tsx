
"use client";

import { useEffect, useState } from "react";
import { getTransactions } from "@/lib/firebase/services";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { format } from 'date-fns';
import { Badge } from "@/components/ui/badge";
import { ChevronDown, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { PaymentMethod } from "../pos/page";

type Transaction = {
  id: string;
  date: Date;
  total: number;
  amountPaid: number;
  change: number;
  paymentMethod: PaymentMethod;
  cart: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    discount: number;
  }[];
};

type PaymentFilter = PaymentMethod | "All";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>("All");

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const data = await getTransactions();
      setTransactions(data as Transaction[]);
      setIsLoading(false);
    }
    fetchData();
  }, []);

  const filteredTransactions = transactions.filter(transaction => {
    // Payment Method Filter
    if (paymentFilter !== 'All' && transaction.paymentMethod !== paymentFilter) {
        return false;
    }
    
    // Search Term Filter
    if (searchTerm === "") return true;

    const lowercasedTerm = searchTerm.toLowerCase();
    return (
      transaction.id.toLowerCase().includes(lowercasedTerm) ||
      format(transaction.date, 'PPP p').toLowerCase().includes(lowercasedTerm) ||
      transaction.total.toString().includes(lowercasedTerm) ||
      transaction.paymentMethod.toLowerCase().includes(lowercasedTerm) ||
      transaction.cart.some(item => item.name.toLowerCase().includes(lowercasedTerm))
    )
  });

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            A list of all completed sales transactions. Click a row to view details.
          </CardDescription>
          <div className="flex flex-col md:flex-row gap-2 mt-4">
            <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                type="search"
                placeholder="Search by ID, date, amount, or item name..."
                className="w-full pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <Select value={paymentFilter} onValueChange={(value) => setPaymentFilter(value as PaymentFilter)}>
                <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by payment..." />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="All">All Payments</SelectItem>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Card">Card</SelectItem>
                    <SelectItem value="QRIS">QRIS</SelectItem>
                </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
            <div className="border rounded-md">
                <div className="hidden md:grid grid-cols-5 items-center px-4 py-3 font-medium text-muted-foreground border-b">
                    <div className="col-span-2">Transaction ID</div>
                    <div className="col-span-1">Date</div>
                    <div className="col-span-1">Payment</div>
                    <div className="col-span-1 text-right">Total</div>
                </div>
                 <Accordion type="single" collapsible className="w-full">
                    {filteredTransactions.map(transaction => (
                         <AccordionItem value={transaction.id} key={transaction.id} className="border-b last:border-b-0">
                            <AccordionTrigger className="hover:no-underline hover:bg-muted/50 p-0">
                               <div className="grid grid-cols-2 md:grid-cols-5 items-center w-full px-4 py-4 text-sm text-left">
                                   <div className="font-medium md:col-span-2 truncate" title={transaction.id}>
                                        <span className="md:hidden font-semibold mr-2">ID:</span>
                                        {transaction.id}
                                   </div>
                                   <div className="text-right md:text-left md:col-span-1">
                                        <span className="md:hidden font-semibold mr-2">Date:</span>
                                        {format(transaction.date, 'PPP p')}
                                   </div>
                                   <div className="mt-2 md:mt-0 md:col-span-1">
                                        <Badge variant="outline">{transaction.paymentMethod}</Badge>
                                   </div>
                                   <div className="mt-2 md:mt-0 font-bold md:font-normal text-left md:text-right md:col-span-1">
                                         <span className="md:hidden font-semibold mr-2">Total:</span>
                                        Rp {transaction.total.toLocaleString("id-ID")}
                                   </div>
                               </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="p-4 bg-muted/50 rounded-md m-4 mt-0 border">
                                   <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                                        <p><strong>Total:</strong> Rp {transaction.total.toLocaleString("id-ID")}</p>
                                        <p><strong>Amount Paid:</strong> Rp {transaction.amountPaid.toLocaleString("id-ID")}</p>
                                        <p><strong>Change:</strong> Rp {transaction.change.toLocaleString("id-ID")}</p>
                                        <p><strong>Payment Method:</strong> {transaction.paymentMethod}</p>
                                   </div>

                                    <Table>
                                        <TableHeader>
                                        <TableRow>
                                            <TableHead>Product</TableHead>
                                            <TableHead className="text-center">Quantity</TableHead>
                                            <TableHead className="text-right">Total Price</TableHead>
                                        </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                        {transaction.cart.map(item => (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    {item.name}
                                                    {item.discount > 0 && <Badge variant="secondary" className="ml-2">{item.discount}% off</Badge>}
                                                </TableCell>
                                                <TableCell className="text-center">{item.quantity}</TableCell>
                                                <TableCell className="text-right">Rp {(item.price * item.quantity).toLocaleString("id-ID")}</TableCell>
                                            </TableRow>
                                        ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </AccordionContent>
                         </AccordionItem>
                    ))}
                </Accordion>
            </div>
            {isLoading && <p className="text-center mt-4">Loading transactions...</p>}
            {!isLoading && filteredTransactions.length === 0 && <p className="text-center mt-4">No transactions found.</p>}
        </CardContent>
      </Card>
    </div>
  );
}

    