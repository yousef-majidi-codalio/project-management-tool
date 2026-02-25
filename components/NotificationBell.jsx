
        import React from "react";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, Badge } from "@heroui/react";
import { BellIcon } from "@heroicons/react/24/outline";
        export default function NotificationBell({ count = 0, items = [], onItemClick }) {
        return (
            <Dropdown>
    <DropdownTrigger>
    <Badge content={count} color="danger" shape="circle">
    <Button isIconOnly variant="light" className="rounded-full w-10 h-10">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </Badge>
    </DropdownTrigger>
    <DropdownMenu
    aria-label="Notifications"
    onAction={(key) => onItemClick && onItemClick(key)}
    classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[240px]",
    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10 data-[hover=true]:text-[var(--color-primary-light)]"
    }}
    >
    {items && items.length > 0 ? (
    items.map((item, idx) => (
    <DropdownItem key={item.key || `n-${idx}`}>{item.label}</DropdownItem>
    ))
    ) : (
    <DropdownItem key="empty" isReadOnly>
    <span className="text-[var(--color-text)]/70">No new notifications</span>
    </DropdownItem>
    )}
    </DropdownMenu>
    </Dropdown>
        );
        }
