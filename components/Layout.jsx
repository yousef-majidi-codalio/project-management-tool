
        import React, { useEffect, useState } from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Button, Switch } from "@heroui/react";
import { NavLink } from "react-router-dom";
import { 
  HomeIcon,
  FireIcon,
  StarIcon,
  AdjustmentsHorizontalIcon,
  UserIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  PlusIcon
} from "@heroicons/react/24/outline";
import NotificationBell from "./NotificationBell";
import UserAvatarMenu from "./UserAvatarMenu";
import SearchInput from "./SearchInput";
        export default function Layout({ children, onSearch, onNavClick, onUserMenuSelect }) {
  const [theme, setTheme] = useState(() => {
  if (typeof window === 'undefined') return 'dark';
  return window.localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
  const root = document.documentElement;
  if (theme === 'light') {
  root.setAttribute('data-theme', 'light');
  } else {
  root.removeAttribute('data-theme');
  }
  if (typeof window !== 'undefined') {
  window.localStorage.setItem('theme', theme);
  }
  }, [theme]);

  const handleToggleTheme = (isSelected) => {
  setTheme(isSelected ? 'dark' : 'light');
  };

  const navItems = [
  { to: '/', label: 'Home', icon: <HomeIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/dashboard', label: 'Dashboard', icon: <FireIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/projects', label: 'Projects', icon: <StarIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/tasks', label: 'Tasks', icon: <AdjustmentsHorizontalIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/login', label: 'Login', icon: <UserIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/users', label: 'Users', icon: <UserCircleIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/settings', label: 'Settings', icon: <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  { to: '/signup', label: 'Signup', icon: <PlusIcon className="w-5 h-5 text-[var(--color-text)]" /> },
  ];
        return (
            <div className="min-h-screen flex bg-[var(--color-background)] text-[var(--color-text)]">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col gap-4 p-4 border-r border-[var(--color-border)] bg-[var(--color-surface)]/60 backdrop-blur-md">
    <div className="flex items-center gap-2 px-2 py-3">
    <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-primary">
    <span className="text-[var(--color-text)] font-bold">PM</span>
    </div>
    <h1 className="text-[var(--color-text)] font-semibold text-lg">Project Management Tool</h1>
    </div>
    <nav className="flex-1 overflow-y-auto">
    <ul className="space-y-1 pr-2">
    {navItems.map((item) => (
    <li key={item.to}>
    <NavLink
    to={item.to}
    onClick={() => onNavClick && onNavClick(item.to)}
    activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary-light)]"
    className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors text-[var(--color-text)]"
    >
    {item.icon}
    <span className="text-[var(--color-text)] text-sm">{item.label}</span>
    </NavLink>
    </li>
    ))}
    </ul>
    </nav>
    <div className="mt-auto px-2">
    <div className="rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
    <p className="text-[var(--color-text)] text-sm font-medium">Pro tip</p>
    <p className="text-[var(--color-text)]/70 text-xs mt-1">Press / to focus search. Use @ to mention teammates.</p>
    </div>
    </div>
    </aside>

    {/* Main area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
    <NavbarContent justify="start" className="md:hidden">
    <NavbarMenuToggle className="text-[var(--color-text)]" />
    <NavbarBrand>
    <span className="text-[var(--color-text)] font-semibold">PM Tool</span>
    </NavbarBrand>
    </NavbarContent>
    <NavbarContent className="hidden md:flex" justify="start">
    <div className="w-80">
    <SearchInput onSearch={onSearch} />
    </div>
    </NavbarContent>
    <NavbarContent justify="end" className="items-center gap-3">
    <Switch
    isSelected={theme === "dark"}
    onValueChange={handleToggleTheme}
    className="text-[var(--color-text)]"
    size="sm"
    >
    <span className="text-[var(--color-text)] text-xs ml-1">{theme === "dark" ? "Dark" : "Light"}</span>
    </Switch>
    <NotificationBell count={3} items={[{ key: "1", label: "New comment on Task #24" }, { key: "2", label: "Sprint planning at 3 PM" }]} />
    <UserAvatarMenu onSelect={onUserMenuSelect} userName="Alex" />
    </NavbarContent>
    <NavbarMenu className="md:hidden bg-[var(--color-background)]/90">
    {navItems.map((item) => (
    <NavbarMenuItem key={item.to}>
    <NavLink
    to={item.to}
    onClick={() => onNavClick && onNavClick(item.to)}
    activeClassName="text-[var(--color-primary-light)]"
    className="flex items-center gap-3 px-2 py-2 rounded-lg text-[var(--color-text)]"
    >
    {item.icon}
    <span className="text-[var(--color-text)] text-sm">{item.label}</span>
    </NavLink>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>

    {/* Content */}
    <main className="flex-1 p-4 md:p-6 lg:p-8 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
        );
        }
