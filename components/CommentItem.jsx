
        import React from "react";
import { Card, CardBody, Avatar, Button } from "@heroui/react";
        export default function CommentItem({ author, avatarUrl = "https://i.pravatar.cc/100?img=12", timestamp, content, actionLabel }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
    <CardBody className="p-4 flex items-start gap-3">
    <Avatar src={avatarUrl} name={author} className="w-9 h-9" />
    <div className="flex-1">
    <div className="flex items-center gap-2">
    <span className="text-[var(--color-text)] text-sm font-medium">{author}</span>
    <span className="text-[var(--color-text)]/60 text-xs">{timestamp}</span>
    </div>
    <p className="text-[var(--color-text)]/90 text-sm mt-1">{content}</p>
    {actionLabel ? (
    <div className="mt-2">
    <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary-light)]">{actionLabel}</Button>
    </div>
    ) : null}
    </div>
    </CardBody>
    </Card>
        );
        }
