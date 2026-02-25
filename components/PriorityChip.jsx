
        import React from "react";
import { Chip, Tooltip } from "@heroui/react";
        export default function PriorityChip({ priority = "Medium" }) {
  const palette = {
  Low: "bg-[var(--color-secondary)]/15 text-[var(--color-secondary-light)]",
  Medium: "bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]",
  High: "bg-[var(--color-accent)]/15 text-[var(--color-accent-light)]",
  Urgent: "bg-[var(--color-accent)]/25 text-[var(--color-accent-light)]"
  };
  const colorClass = palette[priority] || "bg-[var(--color-border)]/30 text-[var(--color-text)]/80";
        return (
            <Tooltip content={`${priority} priority`} placement="top" className="text-[var(--color-text)]">
    <Chip size="sm" className={`rounded-full ${colorClass} px-2`}>{priority}</Chip>
    </Tooltip>
        );
        }
