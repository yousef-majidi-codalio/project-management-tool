
        import React from "react";
import { Card, CardBody, Button } from "@heroui/react";
        export default function EmptyState({ title, description, actionLabel, onAction }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)] text-center p-8">
    <CardBody className="space-y-3">
    <h3 className="text-[var(--color-text)] font-semibold">{title || "Nothing here yet"}</h3>
    <p className="text-[var(--color-text)]/80 text-sm">{description || "Start by creating a new item to see it here."}</p>
    {actionLabel && (
    <div className="pt-2">
    <Button onPress={onAction} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">{actionLabel}</Button>
    </div>
    )}
    </CardBody>
    </Card>
        );
        }
