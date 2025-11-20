"use client";

import * as React from "react";
import { Link } from "@/i18n/routing";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Users,
  Settings,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();
  const t = useTranslations();

  const navigation = [
    {
      title: t("dashboard.overview"),
      items: [
        {
          title: t("nav.dashboard"),
          icon: LayoutDashboard,
          href: "/dashboard",
        },
      ],
    },
    {
      title: t("nav.customers"),
      items: [
        {
          title: t("nav.users"),
          icon: Users,
          href: "/customers/users",
        },
      ],
    },
    {
      title: t("nav.settings"),
      items: [
        {
          title: t("nav.admins"),
          icon: Settings,
          href: "/settings/admins",
        },
      ],
    },
  ];

  return (
    <Sidebar>
      <SidebarContent>
        <div className="px-3 py-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Next + Worker Monorepo Starter
          </h2>
        </div>

        {navigation.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={item.href}>
                          <Icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

