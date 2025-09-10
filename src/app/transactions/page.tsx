
"use client";

import { useEffect, useState } from "react";
import { getTransactions } from "@/lib/firebase/services";
import { Button } from "@/components/ui/button";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { format } from 'date-fns';
import { Badge } from "@/components/ui/badge";

type Transaction = {
  id: string;
  date: Date;
  total: number;
  amountPaid: number;
  change: number;
  cart: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    discount: number;
  }[];
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const data = await getTransactions();
      setTransactions(data as Transaction[]);
      setIsLoading(false);
    }
    fetchData();
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            A list of all completed sales transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full">
                {transactions.map(transaction => (
                     <AccordionItem value={transaction.id} key={transaction.id}>
                        <AccordionTrigger>
                            <div className="flex justify-between w-full pr-4">
                                <span>Transaction ID: ...{transaction.id.slice(-6)}</span>
                                <span>{format(transaction.date, 'PPP p')}</span>
                                <span className="font-bold">Rp {transaction.total.toLocaleString("id-ID")}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="p-4 bg-muted rounded-md">
                               <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                                    <p><strong>Total:</strong> Rp {transaction.total.toLocaleString("id-ID")}</p>
                                    <p><strong>Amount Paid:</strong> Rp {transaction.amountPaid.toLocaleString("id-ID")}</p>
                                    <p><strong>Change:</strong> Rp {transaction.change.toLocaleString("id-ID")}</p>
                                    <p><strong>Items:</strong> {transaction.cart.length}</p>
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
            {isLoading && <p>Loading transactions...</p>}
            {!isLoading && transactions.length === 0 && <p>No transactions found.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
