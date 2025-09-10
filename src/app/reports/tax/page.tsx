
"use client";

import { useEffect, useState } from "react";
import { getTaxKeluaran, getTaxMasukan } from "@/lib/firebase/services";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { File } from "lucide-react";

type TaxData = {
  id: string;
  date: string;
  transaction: string;
  customer?: string;
  supplier?: string;
  dpp: number;
  ppn: number;
  total: number;
};

export default function TaxReportsPage() {
  const [taxKeluaranData, setTaxKeluaranData] = useState<TaxData[]>([]);
  const [taxMasukanData, setTaxMasukanData] = useState<TaxData[]>([]);

  useEffect(() => {
    async function fetchData() {
      const keluaranData = await getTaxKeluaran();
      const masukanData = await getTaxMasukan();
      setTaxKeluaranData(keluaranData as TaxData[]);
      setTaxMasukanData(masukanData as TaxData[]);
    }
    fetchData();
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card>
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Tax Reports</CardTitle>
            <CardDescription>
              View and export your input and output tax reports.
            </CardDescription>
          </div>
          <Button size="sm" variant="outline" className="ml-auto gap-1">
            <File className="h-4 w-4" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="keluaran">
            <TabsList>
              <TabsTrigger value="keluaran">Pajak Keluaran</TabsTrigger>
              <TabsTrigger value="masukan">Pajak Masukan</TabsTrigger>
            </TabsList>
            <TabsContent value="keluaran">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Transaction</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead className="text-right">DPP</TableHead>
                    <TableHead className="text-right">PPN</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {taxKeluaranData.map((tax) => (
                    <TableRow key={tax.id}>
                      <TableCell>{tax.date}</TableCell>
                      <TableCell>{tax.transaction}</TableCell>
                      <TableCell>{tax.customer}</TableCell>
                      <TableCell className="text-right">
                        Rp {tax.dpp.toLocaleString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {tax.ppn.toLocaleString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {tax.total.toLocaleString("id-ID")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="masukan">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Transaction</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead className="text-right">DPP</TableHead>
                    <TableHead className="text-right">PPN</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {taxMasukanData.map((tax) => (
                    <TableRow key={tax.id}>
                      <TableCell>{tax.date}</TableCell>
                      <TableCell>{tax.transaction}</TableCell>
                      <TableCell>{tax.supplier}</TableCell>
                      <TableCell className="text-right">
                        Rp {tax.dpp.toLocaleString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {tax.ppn.toLocaleString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {tax.total.toLocaleString("id-ID")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
