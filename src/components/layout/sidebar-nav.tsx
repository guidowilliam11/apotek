
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  HeartPulse,
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BookText,
  FileText,
  ChevronDown,
  LogOut,
  Settings,
  History,
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState } from "react";

export function SidebarNav() {
  const pathname = usePathname();
  const [isAccountsOpen, setAccountsOpen] = useState(
    pathname.startsWith("/accounts")
  );
  const userAvatar = PlaceHolderImages[0];

  const isActive = (path: string) => {
    return pathname === path;
  };

  const isSubActive = (path: string) => {
    return pathname.startsWith(path);
  };

  return (
    <>
      <SidebarHeader className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
                    <HeartPulse className="h-6 w-6" />
                </Button>
                <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Apotek Kharista</span>
            </Link>
        </div>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/")}
              tooltip="Dashboard"
            >
              <Link href="/">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/pos")}
              tooltip="POS"
            >
              <Link href="/pos">
                <ShoppingCart />
                <span>POS System</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/inventory")}
              tooltip="Inventory"
            >
              <Link href="/inventory">
                <Package />
                <span>Inventory</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/transactions")}
              tooltip="Transactions"
            >
              <Link href="/transactions">
                <History />
                <span>Transactions</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <Collapsible open={isAccountsOpen} onOpenChange={setAccountsOpen}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="w-full justify-between"
                  isActive={isSubActive("/accounts")}
                  tooltip="Accounts"
                >
                  <div className="flex items-center gap-2">
                    <Users />
                    <span className="group-data-[collapsible=icon]:hidden">Accounts</span>
                  </div>
                  <span className="group-data-[collapsible=icon]:hidden">
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isAccountsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </SidebarMenuButton>
              </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent className="ml-7 pl-2 border-l group-data-[collapsible=icon]:hidden">
              <SidebarMenuItem className="my-1">
                <SidebarMenuButton
                  asChild
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  isActive={isActive("/accounts/receivable")}
                >
                  <Link href="/accounts/receivable">
                    <span>Receivables</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  isActive={isActive("/accounts/payable")}
                >
                  <Link href="/accounts/payable">
                    <span>Payables</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </CollapsibleContent>
          </Collapsible>

          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/reports/tax")}
              tooltip="Reports"
            >
              <Link href="/reports/tax">
                <FileText />
                <span>Reports</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarSeparator />
        <div className="flex items-center gap-2 p-2">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={userAvatar.imageUrl}
              alt="User Avatar"
              width={40}
              height={40}
              data-ai-hint={userAvatar.imageHint}
            />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-semibold">Jane Doe</span>
            <span className="text-xs text-muted-foreground">Owner</span>
          </div>
          <div className="ml-auto flex items-center gap-1 group-data-[collapsible=icon]:hidden">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </SidebarFooter>
    </>
  );
}
