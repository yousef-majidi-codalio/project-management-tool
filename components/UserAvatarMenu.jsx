
        import React from "react";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Button } from "@heroui/react";
import { UserIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
        export default function UserAvatarMenu({ onSelect, userName = "", avatarUrl = "https://i.pravatar.cc/150?img=32" }) {
        return (
            <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="px-2 min-w-0 rounded-full">
    <div className="flex items-center gap-2">
    <Avatar src={avatarUrl} name={userName} className="w-8 h-8" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu 
    aria-label="User menu"
    onAction={(key) => onSelect && onSelect(key)}
    classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]",
    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10 data-[hover=true]:text-[var(--color-primary-light)]"
    }}
    >
    <DropdownItem key="profile" startContent={<UserIcon className="w-4 h-4 text-[var(--color-text)]" />}>Profile</DropdownItem>
    <DropdownItem key="settings" startContent={<Cog6ToothIcon className="w-4 h-4 text-[var(--color-text)]" />}>Settings</DropdownItem>
    <DropdownItem key="logout" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
        );
        }
