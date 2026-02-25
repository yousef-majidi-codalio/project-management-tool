
        import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function SearchInput({ placeholder, onSearch, onChange }) {
  const [value, setValue] = useState("");
        return (
            <div className="flex items-center gap-2">
    <Input
    aria-label="Global search"
    labelPlacement="outside"
    placeholder={placeholder || "Search projects, tasks, people..."}
    value={value}
    onValueChange={(val) => {
    setValue(val);
    if (onChange) onChange(val);
    }}
    classNames={{
    base: "w-full max-w-md",
    inputWrapper: "backdrop-blur-sm bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl shadow-sm h-11",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70 text-sm",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)] pointer-events-none" />}
    onKeyDown={(e) => {
    if (e.key === "Enter" && onSearch) onSearch(value);
    }}
    />
    <Button
    size="md"
    onPress={() => onSearch && onSearch(value)}
    className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-4 h-11 hover:opacity-95 transition-opacity"
    >
    <span className="text-[var(--color-text)] text-sm">Search</span>
    </Button>
    </div>
        );
        }
