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

import { Form } from "./Form.tsx";

import type {  SidebarProps } from "../../types/kandan";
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

