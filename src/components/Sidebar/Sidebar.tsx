import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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

import type {
  Action,
  Task,
  Status,
  Priority,
  SidebarState,
} from "../../types/kandan";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { ru } from "date-fns/locale";

import { useState } from "react";
import type { FormEvent, SetStateAction, Dispatch } from "react";
import { format } from "date-fns";

type SidebarProps = {
  dispatch: React.Dispatch<Action>;
  sidebarState: SidebarState;
  onClose: () => void;
};

export const Sidebar = ({ dispatch, sidebarState, onClose }: SidebarProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [formKey, setFormKey] = useState(0);

  const status = [
    { label: "К выполнению", value: "todo" },
    { label: "В процессе", value: "inProgress" },
    { label: "Выполнено", value: "done" },
  ];

  const priority = [
    { label: "Низкий", value: "low" },
    { label: "Средний", value: "medium" },
    { label: "Высокий", value: "high" },
  ];

  function parseStatus(value: FormDataEntryValue | null): Status {
    switch (value) {
      case "todo":
      case "inProgress":
      case "done":
        return value;
      default:
        return "todo";
    }
  }

  function parsePriority(value: FormDataEntryValue | null): Priority {
    switch (value) {
      case "low":
      case "medium":
      case "high":
        return value;
      default:
        return "low";
    }
  }
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description")),
      status: parseStatus(formData.get("status")),
      priority: parsePriority(formData.get("priority")),
      executor: String(formData.get("executor")),
      deadline: String(formData.get("deadline")),
    };

    console.log("Элемент формы:", e.currentTarget);
    console.log("Все ключи:", [...new FormData(e.currentTarget).entries()]);
    dispatch({ type: "ADD_TASK", payload: newTask });

    setFormKey((prev) => prev + 1);
    setSidebarState(null);
  }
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
          <form key={formKey} className="flex flex-col" onSubmit={onSubmit}>
            <label>
              Название задачи:
              <input name="title" />
            </label>

            <Select name="status" items={status}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Выберите статус" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {status.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select name="priority" items={priority}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Выберите приоритет" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {priority.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <label>
              Описание
              <textarea name="description" />
            </label>

            <label>
              Исполнитель
              <input name="executor" />
            </label>

            <label>
              Дедлайн:
              <input
                type="hidden"
                name="deadline"
                value={format(date, "dd.MM.yyyy", { locale: ru })}
              />
              <Popover>
                <PopoverTrigger>
                  {date ? (
                    format(date, "dd.MM.yyyy", { locale: ru })
                  ) : (
                    <span>Укажите дедлайн</span>
                  )}
                  <CalendarIcon />
                </PopoverTrigger>
                <PopoverContent>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-lg border "
                    locale={ru}
                  />
                </PopoverContent>
              </Popover>
            </label>
            <button type="submit">Добавить задачу</button>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
};
