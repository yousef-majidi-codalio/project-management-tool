
        import React from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from "@heroui/react";
        export default function ConfirmDialog({ isOpen, onOpenChange, onConfirm, onCancel, title = "Confirm action", description = "Are you sure?", confirmLabel, cancelLabel }) {
        return (
            <Modal isOpen={isOpen} onOpenChange={onOpenChange} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl" }}>
    <ModalContent>
    <ModalHeader className="text-[var(--color-text)]">{title}</ModalHeader>
    <ModalBody>
    <p className="text-[var(--color-text)]/90 text-sm">{description}</p>
    </ModalBody>
    <ModalFooter>
    <Button variant="light" onPress={onCancel} className="rounded-xl text-[var(--color-text)]">{cancelLabel || "Cancel"}</Button>
    <Button onPress={onConfirm} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">{confirmLabel || "Confirm"}</Button>
    </ModalFooter>
    </ModalContent>
    </Modal>
        );
        }
