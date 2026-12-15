"use client";

import {
  CalendarIcon,
  CreditCardIcon,
  HouseIcon,
  MessageCircleIcon,
  PlusIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const sidebarItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: HouseIcon,
  },
  {
    title: "Q&A",
    url: "/qa",
    icon: MessageCircleIcon,
  },
  {
    title: "Meetings",
    url: "/meetings",
    icon: CalendarIcon,
  },
  {
    title: "Billing",
    url: "/billing",
    icon: CreditCardIcon,
  },
] as const;

const projects = [
  { name: "Project 1", url: "/dashboard" },
  { name: "Project 2", url: "/qa" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas" variant="inset">
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex h-8 items-center px-2 font-semibold"
        >
          Dinosys
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      render={
                        <Link
                          href={item.url}
                          className={
                            isActive ? "!bg-primary !text-white" : undefined
                          }
                        />
                      }
                      isActive={isActive}
                      tooltip={item.title}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <span>Your Projects</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {projects.map((project) => {
                const isActive = pathname === project.url;

                return (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton
                      render={
                        <Link
                          href={project.url}
                          className={
                            isActive ? "!bg-primary !text-white" : undefined
                          }
                        />
                      }
                      isActive={isActive}
                      tooltip={project.name}
                    >
                      <span>{project.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
              <SidebarMenuItem>
                <Button
                  render={<Link href="/create" />}
                  nativeButton={false}
                  variant="outline"
                  size="sm"
                  className="w-fit"
                >
                  <PlusIcon />
                  <span>Create Project</span>
                </Button>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
