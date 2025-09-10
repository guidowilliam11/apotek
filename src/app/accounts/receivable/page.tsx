
"use client";

import { useEffect, useState } from "react";
import { getReceivables } from "@/lib/firebase/services";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";

type Receivable = {
  id: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  status: string;
};

export default function AccountsReceivablePage() {
  const [receivablesData, setReceivablesData] = useState<Receivable[]>([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getReceivables();
      setReceivablesData(data as Receivable[]);
    }
    fetchData();
  }, []);

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case "Paid":
        return "default";
      case "Pending":
        return "secondary";
      case "Overdue":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card>
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Accounts Receivable</CardTitle>
            <CardDescription>
              Manage outstanding invoices from customers.
            </CardDescription>
          </div>
          <Button asChild size="sm" className="ml-auto gap-1">
            <a href="#">
              <PlusCircle className="h-4 w-4" />
              Add Invoice
            </a>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {receivablesData.map((receivable) => (
                <TableRow key={receivable.id}>
                  <TableCell className="font-medium">{receivable.id}</TableCell>
                  <TableCell>{receivable.customer}</TableCell>
                  <TableCell>{receivable.issueDate}</TableCell>
                  <TableCell>{receivable.dueDate}</TableCell>
                  <TableCell className="text-right">
                    Rp {receivable.amount.toLocaleString("id-ID")}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(receivable.status)}>
                      {receivable.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Record Payment</DropdownMenuItem>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
