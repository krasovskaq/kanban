import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import type { Action, SidebarState, SidebarProps } from "../../types/kandan";

import { Form } from "./Form.tsx";

export const Sidebar = ({
  dispatch,
  sidebarState,
  onClose,
  isOpen,
}: SidebarProps) => {
  return (
    <div>
      <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <SheetContent
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget && !isOpen) {
              onClose();
            }
          }}
        >
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
          </SheetHeader>
          <Form
            dispatch={dispatch}
            sidebarState={sidebarState}
            onClose={onClose}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
};
