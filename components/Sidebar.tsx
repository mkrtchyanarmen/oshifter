"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import LogoSvg from "@/assets/icons/logo.svg";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DashboardIcon from "@/assets/icons/dashboard.svg";
import ConnectorIcon from "@/assets/icons/connector.svg";
import ClassificationIcon from "@/assets/icons/classification.svg";
import WorkflowIcon from "@/assets/icons/workflow.svg";
import PoliciesIcon from "@/assets/icons/policy.svg";
import UserIcon from "@/assets/icons/user.svg";
import { Settings, User, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserContext } from "@/context/UserContext";

interface MenuItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  active?: boolean;
  disabled?: boolean;
  subLinks?: { label: string; href: string; roles: string[] }[];
  role?: string;
}

function MenuItem({
  icon: Icon,
  label,
  href,
  active = false,
  disabled = false,
  subLinks = [],
  role,
}: MenuItemProps) {
  if (disabled) {
    return (
      <Button
        variant="ghost"
        disabled
        className={cn(
          "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal cursor-not-allowed opacity-50",
          "text-gray-400"
        )}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="text-base whitespace-nowrap">{label}</span>
      </Button>
    );
  }

  return (
    <>
      <Link href={href} className="w-full">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal cursor-pointer",
            active
              ? "bg-white text-[#4547cf] hover:text-[#4547cf] shadow-sm hover:bg-white font-semibold"
              : "text-black hover:bg-white hover:text-[#4547cf]"
          )}
        >
          <Icon className="w-5 shrink-0" />
          <span className="text-base whitespace-nowrap">{label}</span>
        </Button>
      </Link>
      {active && (
        <>
          {subLinks
            ?.filter((subLink) => subLink.roles.includes(role ?? ""))
            .map((subLink, idx) => (
              <Link href={subLink.href} key={idx}>
                <Button
                  key={idx}
                  variant="link"
                  className="w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal cursor-pointer pl-12"
                >
                  <span className="text-base whitespace-nowrap">
                    {subLink.label}
                  </span>
                </Button>
              </Link>
            ))}
        </>
      )}
    </>
  );
}

function AdminDropdown() {
  const { user, changeUser } = useUserContext();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-auto p-3 rounded-xl font-normal cursor-pointer"
          )}
        >
          <User className="w-4 h-4 shrink-0" />
          <span className="text-base whitespace-nowrap">{user.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" className="w-48">
        <DropdownMenuItem
          onClick={() =>
            changeUser({
              name: "Admin",
              role: "admin",
              email: "admin@omnishift.ai",
              avatar: undefined,
            })
          }
        >
          <User className="mr-2 w-4 h-4" />
          Admin
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            changeUser({
              name: "IG",
              role: "ig",
              email: "ig@omnishift.ai",
              avatar: undefined,
            })
          }
        >
          <HelpCircle className="mr-2 w-4 h-4" />
          IG
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useUserContext();

  const menuItems = [
    {
      icon: DashboardIcon,
      label: "Dashboard",
      href: "/dashboard",
      roles: ["admin", "ig"],
    },
    {
      icon: ConnectorIcon,
      label: "Data Connector",
      href: "/connector",
      roles: ["admin"],
    },
    {
      icon: UserIcon,
      label: "User Management ",
      href: "/profile",
      roles: ["admin"],
      disabled: true,
    },
    {
      icon: ClassificationIcon,
      label: "Classification",
      href: "/classification",
      roles: ["admin", "ig"],
      subLinks: [
        {
          label: "Review",
          href: "/classification/1",
          roles: ["ig"],
        },
      ],
    },
    {
      icon: WorkflowIcon,
      label: "Workflow",
      href: "/workflow",
      roles: ["admin", "ig"],
    },
    {
      icon: PoliciesIcon,
      label: "Policies",
      href: "/policies",
      roles: ["admin", "ig"],
    },
  ];

  const bottomItems = [
    { icon: Settings, label: "Settings", href: "/settings", disabled: true },
  ];

  return (
    <div className="box-border relative min-h-screen p-5 w-[280px]">
      <div className="bg-[#f9f9ff] content-stretch flex flex-col items-start justify-between p-3 w-60 rounded-xl h-[calc(100vh-40px)]">
        {/* Top Section */}
        <div className="content-stretch flex flex-col gap-5 items-start justify-start relative shrink-0 w-full">
          {/* Logo */}
          <LogoSvg className="h-8 w-auto" />

          {/* Main Menu */}
          <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full">
            {menuItems
              .filter((item) => item.roles.includes(user.role))
              .map((item) => (
                <MenuItem
                  key={item.href}
                  icon={item.icon}
                  label={item.label}
                  href={item.href}
                  active={
                    item.href === "/"
                      ? pathname === item.href
                      : pathname.includes(item.href)
                  }
                  disabled={item.disabled}
                  subLinks={item.subLinks}
                  role={user.role}
                />
              ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="content-stretch flex flex-col gap-1 items-start justify-start relative shrink-0 w-full">
          {bottomItems.map((item) => (
            <MenuItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              href={item.href}
              active={pathname === item.href}
              disabled={item.disabled}
            />
          ))}
          <AdminDropdown />
        </div>
      </div>
    </div>
  );
}
