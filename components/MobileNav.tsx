"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import LogoSvg from "@/assets/icons/logo.svg";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  LayoutDashboard,
  Grid3X3,
  FileText,
  Workflow,
  Shield,
  Settings,
  User,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Grid3X3, label: "Classification", href: "/classification" },
    { icon: FileText, label: "Review", href: "/review" },
    { icon: Workflow, label: "Workflow", href: "/workflow" },
    { icon: Shield, label: "Policies", href: "/policies" },
  ];

  const bottomItems = [
    { icon: Settings, label: "Settings", href: "/settings", disabled: true },
  ];

  function MobileAdminDropdown() {
    const isAdminActive = pathname === "/admin" || pathname === "/ig";

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal",
              isAdminActive
                ? "bg-white text-[#4547cf] shadow-sm hover:bg-white font-semibold"
                : "text-black hover:bg-white/50"
            )}
          >
            <User className="w-4 h-4 shrink-0" />
            <span className="text-base whitespace-nowrap">Admin</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" className="w-48">
          <DropdownMenuItem asChild>
            <Link
              href="/admin"
              className="cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <User className="mr-2 w-4 h-4" />
              Admin
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link
              href="/ig"
              className="cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <HelpCircle className="mr-2 w-4 h-4" />
              IG
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-sm z-20 px-4 py-3 flex items-center justify-between">
        <LogoSvg className="h-6 w-auto" />

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 bg-[#f9f9ff] p-0">
            <div className="flex flex-col h-full p-3">
              <SheetHeader className="pb-6">
                <SheetTitle className="text-left">
                  <LogoSvg className="h-6 w-auto" />
                </SheetTitle>
              </SheetHeader>

              {/* Main Menu */}
              <div className="flex-1 space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                    >
                      <Button
                        variant="ghost"
                        className={cn(
                          "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal",
                          pathname === item.href
                            ? "bg-white text-[#4547cf] shadow-sm hover:bg-white font-semibold"
                            : "text-black hover:bg-white/50"
                        )}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="text-base whitespace-nowrap">
                          {item.label}
                        </span>
                      </Button>
                    </Link>
                  );
                })}
              </div>

              {/* Bottom Menu */}
              <div className="space-y-1 pt-4 border-t border-white/20">
                {bottomItems.map((item) => {
                  const Icon = item.icon;
                  if (item.disabled) {
                    return (
                      <Button
                        key={item.href}
                        variant="ghost"
                        disabled
                        className={cn(
                          "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal cursor-not-allowed opacity-50",
                          "text-gray-400"
                        )}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="text-base whitespace-nowrap">
                          {item.label}
                        </span>
                      </Button>
                    );
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                    >
                      <Button
                        variant="ghost"
                        className={cn(
                          "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal",
                          pathname === item.href
                            ? "bg-white text-[#4547cf] shadow-sm hover:bg-white font-semibold"
                            : "text-black hover:bg-white/50"
                        )}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="text-base whitespace-nowrap">
                          {item.label}
                        </span>
                      </Button>
                    </Link>
                  );
                })}
                <MobileAdminDropdown />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
