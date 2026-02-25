
        import React from "react";
import { Chip, Tooltip } from "@heroui/react";
        export default function StatusBadge({ status = "Open", tooltip }) {
  const palette = {
  Open: "bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]",
  "In Progress": "bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)]",
  Blocked: "bg-[var(--color-accent)]/15 text-[var(--color-accent-light)]",
  Done: "bg-[var(--color-secondary)]/20 text-[var(--color-secondary-light)]"
  };
  const colorClass = palette[status] || "bg-[var(--color-border)]/30 text-[var(--color-text)]/80";
        return (
            <Tooltip content={tooltip || status} placement="top" className="text-[var(--color-text)]">
    <Chip size="sm" className={`rounded-full ${colorClass} px-2`}>{status}</Chip>
    </Tooltip>
        );
        }
