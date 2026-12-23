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

import type { Action, SidebarState, SidebarProps } from "../../types/kandan";

import { Form } from "./Form.tsx";

export const Sidebar = ({ dispatch, sidebarState, onClose }: SidebarProps) => {
  return (
    <div>
      <Sheet
        open={sidebarState !== null}
        onOpenChange={(open) => !open && onClose()}
      >
        <SheetContent>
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
