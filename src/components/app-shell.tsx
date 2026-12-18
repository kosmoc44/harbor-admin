"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ChevronRightIcon,
  ChevronsUpDownIcon,
  CodeIcon,
  MenuIcon,
  MonitorIcon,
  MoonIcon,
  PanelLeftIcon,
  SettingsIcon,
  SunIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchDialog } from "@/components/search-dialog";
import { Notifications } from "@/components/notifications";
import { navGroups, pages } from "@/components/nav";

const SOURCE_URL = "https://github.com/kosmoc44/harbor-admin";

function Logo() {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-chart-1 to-chart-5 text-white shadow-sm ring-1 ring-black/5">
      <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
        <path d="M4 15c2.5 2.7 5.2 4 8 4s5.5-1.3 8-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M12 4v11M8.5 7.5h7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Brand({ collapsed }: { collapsed?: boolean }) {
  return (
    <Link href="/" className="flex h-10 items-center gap-2.5 rounded-lg px-1.5">
      <Logo />
      {!collapsed && (
        <span className="grid leading-tight">
          <span className="text-sm font-semibold tracking-tight">Harbor Goods</span>
          <span className="text-xs text-muted-foreground">Store admin</span>
        </span>
      )}
    </Link>
  );
}

function NavLinks({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="grid gap-5" aria-label="Main">
      {navGroups.map((group) => (
        <div key={group.label} className="grid gap-0.5">
          {collapsed ? (
            <div className="mx-auto mb-1 h-px w-5 bg-sidebar-border" />
          ) : (
            <p className="px-2.5 pb-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              {group.label}
            </p>
          )}
          {group.items.map(({ href, label, icon: Icon, badge }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                title={collapsed ? label : undefined}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  active && "bg-background text-foreground shadow-xs ring-1 ring-sidebar-border hover:bg-background",
                  collapsed && "justify-center px-0",
                )}
              >
                <Icon className={cn("size-4 shrink-0", active && "text-chart-1")} />
                {!collapsed && <span>{label}</span>}
                {!collapsed && badge ? (
                  <span className="ml-auto rounded-md bg-sidebar-accent px-1.5 py-px text-[11px] font-medium text-muted-foreground tabular-nums group-aria-[current=page]:bg-muted">
                    {badge}
                  </span>
                ) : null}
                {collapsed && badge ? (
                  <span className="absolute top-1.5 right-2 size-1.5 rounded-full bg-chart-1" />
                ) : null}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function UserMenu({ collapsed }: { collapsed?: boolean }) {
  const { theme, setTheme } = useTheme();
  const themes = [
    { value: "light", label: "Light", icon: SunIcon },
    { value: "dark", label: "Dark", icon: MoonIcon },
    { value: "system", label: "System", icon: MonitorIcon },
  ];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left transition-colors hover:bg-sidebar-accent",
            collapsed && "justify-center",
          )}
        >
          <Avatar className="size-8 rounded-lg">
            <AvatarFallback className="rounded-lg bg-chart-1/15 text-xs font-semibold text-chart-1">JL</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <>
              <span className="grid min-w-0 leading-tight">
                <span className="truncate text-sm font-medium">Jordan Lee</span>
                <span className="truncate text-xs text-muted-foreground">Store manager</span>
              </span>
              <ChevronsUpDownIcon className="ml-auto size-4 text-muted-foreground" />
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-56">
        <DropdownMenuLabel>
          <p>Jordan Lee</p>
          <p className="text-xs font-normal text-muted-foreground">Demo account, sample data</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <SettingsIcon /> Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href={SOURCE_URL} target="_blank" rel="noreferrer">
            <CodeIcon /> Source code
          </a>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Theme</DropdownMenuLabel>
        <div className="grid grid-cols-3 gap-1 px-1 pb-1">
          {themes.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setTheme(value)}
              aria-pressed={theme === value}
              className="flex flex-col items-center gap-1 rounded-md border border-transparent py-1.5 text-xs text-muted-foreground hover:bg-accent aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground"
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SidebarBody({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  return (
    <>
      <Brand collapsed={collapsed} />
      <div className="scrollbar-thin -mx-1 flex-1 overflow-y-auto px-1 py-2">
        <NavLinks collapsed={collapsed} onNavigate={onNavigate} />
      </div>
      {!collapsed && (
        <div className="rounded-lg border border-sidebar-border bg-background/60 p-3 text-xs">
          <p className="font-medium">This is a demo</p>
          <p className="mt-1 text-muted-foreground">Every number comes from made-up orders. Changes reset on reload.</p>
        </div>
      )}
      <UserMenu collapsed={collapsed} />
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);
  const pathname = usePathname();
  const section = "/" + (pathname.split("/")[1] ?? "");
  const title = pages.find((p) => p.href === section)?.label ?? "Overview";

  return (
    <div className="flex min-h-svh">
      <aside
        className={cn(
          "sticky top-0 hidden h-svh shrink-0 flex-col gap-3 p-3 transition-[width] duration-200 lg:flex",
          collapsed ? "w-[4.25rem]" : "w-64",
        )}
      >
        <SidebarBody collapsed={collapsed} />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 gap-3 bg-sidebar p-3">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">Pages of the admin dashboard</SheetDescription>
          <SidebarBody onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col lg:py-2 lg:pr-2">
        <div className="flex min-w-0 flex-1 flex-col bg-background lg:h-[calc(100svh-1rem)] lg:overflow-hidden lg:rounded-xl lg:border lg:shadow-xs">
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:px-4 lg:static lg:px-5">
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="hidden lg:inline-flex"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed((v) => !v)}
            >
              <PanelLeftIcon />
            </Button>
            <div className="mx-1 hidden h-4 w-px bg-border lg:block" />
            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
              <Link href="/" className="hidden text-muted-foreground hover:text-foreground sm:inline">
                Harbor Goods
              </Link>
              <ChevronRightIcon className="hidden size-3.5 text-muted-foreground/60 sm:block" />
              <h1 className="truncate font-medium">{title}</h1>
            </nav>
            <div className="ml-auto flex items-center gap-1.5">
              <SearchDialog />
              <Notifications />
              <ThemeToggle />
            </div>
          </header>
          <main className="scrollbar-thin flex-1 p-4 sm:p-5 lg:overflow-y-auto lg:p-6">
            <div className="mx-auto w-full max-w-[1400px]">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
