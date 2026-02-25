
        import React from "react";
import { Pagination, Button } from "@heroui/react";
        export default function PaginationBar({ page = 1, total = 1, onChange }) {
        return (
            <div className="flex items-center justify-between gap-3">
    <span className="text-[var(--color-text)] text-sm">Page {page} of {total}</span>
    <Pagination
    page={page}
    total={total}
    onChange={(p) => onChange && onChange(p)}
    classNames={{
    item: "text-[var(--color-text)]",
    cursor: "bg-[var(--color-primary)] text-[var(--color-text)]",
    }}
    />
    </div>
        );
        }
