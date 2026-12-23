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
import type {
  Action,
  Task,
  Status,
  Priority,
  SidebarState,
  SidebarProps,
} from "../../types/kandan";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { ru } from "date-fns/locale";

import type { FormEvent, SetStateAction, Dispatch } from "react";
import { format, parse } from "date-fns";

import { useState } from "react";

export const Form = ({ dispatch, sidebarState, onClose }: SidebarProps) => {
  const [formKey, setFormKey] = useState(0);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const editingTask =
    sidebarState?.mode === "edit" ? sidebarState.task : undefined;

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

    if (editingTask) {
      console.log("отредактирована задача");
      return;
    }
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
  }

  return (
    <form
      key={editingTask?.id ?? "new"}
      className="flex flex-col"
      onSubmit={onSubmit}
    >
      <label>
        <input name="title" defaultValue={editingTask?.title ?? ""} />
      </label>

      <Select
        name="status"
        items={status}
        defaultValue={editingTask?.status ?? "todo"}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Статус задачи" />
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

      <Select
        name="priority"
        items={priority}
        defaultValue={editingTask?.priority ?? "low"}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Приоритет задачи" />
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

      <textarea
        name="description"
        placeholder="Описание задачи"
        defaultValue={editingTask?.description ?? ""}
      />

      <label>
        Исполнитель:
        <input
          name="executor"
          placeholder="Исполнитель задачи"
          defaultValue={editingTask?.executor ?? ""}
        />
      </label>
      <label>
        Крайний срок:
        <input
          type="hidden"
          name="deadline"
          value={date ? format(date, "dd.MM.yyyy", { locale: ru }) : ""}
        />
      </label>
      <Popover>
        <PopoverTrigger>
          {editingTask?.deadline
            ? editingTask.deadline
            : format(date, "dd.MM.yyyy", { locale: ru })}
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

      <button type="submit">
        {editingTask ? "Сохранить изменения" : "Добавить задачу"}
      </button>
    </form>
  );
};
