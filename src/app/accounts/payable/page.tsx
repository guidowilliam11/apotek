
"use client";

import { useEffect, useState } from "react";
import { getPayables } from "@/lib/firebase/services";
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

type Payable = {
  id: string;
  supplier: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  status: string;
};

export default function AccountsPayablePage() {
  const [payablesData, setPayablesData] = useState<Payable[]>([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getPayables();
      setPayablesData(data as Payable[]);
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
            <CardTitle>Accounts Payable</CardTitle>
            <CardDescription>
              Manage outstanding invoices from suppliers.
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
                <TableHead>Supplier</TableHead>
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
              {payablesData.map((payable) => (
                <TableRow key={payable.id}>
                  <TableCell className="font-medium">{payable.id}</TableCell>
                  <TableCell>{payable.supplier}</TableCell>
                  <TableCell>{payable.issueDate}</TableCell>
                  <TableCell>{payable.dueDate}</TableCell>
                  <TableCell className="text-right">
                    Rp {payable.amount.toLocaleString("id-ID")}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(payable.status)}>
                      {payable.status}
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
