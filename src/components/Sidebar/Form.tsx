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
} from "../../types/kanban";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { ru } from "date-fns/locale";

import type { FormEvent, SetStateAction, Dispatch } from "react";
import { format, parse } from "date-fns";

import { useState, useRef } from "react";

export const Form = ({
  dispatch,
  sidebarState,
  onClose,
  assignees,
}: SidebarProps) => {
  const lastSidebarRef = useRef(sidebarState);
  console.log(lastSidebarRef);
  const isEdit = lastSidebarRef?.current?.mode === "edit";

  const activeTask = lastSidebarRef.current;
  const editingTask: Task | undefined =
    activeTask?.mode === "edit" ? activeTask?.task : undefined;

  const [formKey, setFormKey] = useState(0);
  const [date, setDate] = useState<Date>(() => {
    if (editingTask?.deadline) {
      return parse(editingTask.deadline, "dd.MM.yyyy", new Date());
    }
    return new Date();
  });

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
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
      id: editingTask ? editingTask.id : crypto.randomUUID(),
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description")),
      status: parseStatus(formData.get("status")),
      priority: parsePriority(formData.get("priority")),
      assignee: String(formData.get("assignee")),
      deadline: String(formData.get("deadline")),
    };

    if (editingTask) {
      dispatch({ type: "EDIT_TASK", payload: newTask });
      setFormKey((prev) => prev + 1);
      onClose();
      return;
    }

    console.log("Элемент формы:", e.currentTarget);
    console.log("Все ключи:", [...new FormData(e.currentTarget).entries()]);
    dispatch({ type: "ADD_TASK", payload: newTask });
    onClose();
    setFormKey((prev) => prev + 1);
  }

  function onSelect(newDate: Date | undefined) {
    if (newDate) {
      setDate(newDate);
      setIsCalendarOpen(!isCalendarOpen);
    }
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

      <Select
        name="assignees"
        defaultValue={assignees[editingTask.assignee].name}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Исполнитель задачи" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {Object.values(assignees).map((assignee) => (
              <SelectItem key={assignee.id} value={assignee.name}>
                {assignee.name}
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
          defaultValue={editingTask?.assignee ?? ""}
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
      <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
        <PopoverTrigger>
          {format(date, "dd.MM.yyyy", { locale: ru })}
          <CalendarIcon />
        </PopoverTrigger>
        <PopoverContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={(newDate) => onSelect(newDate)}
            className="rounded-lg border "
            locale={ru}
          />
        </PopoverContent>
      </Popover>

      <button type="submit">
        {isEdit ? "Сохранить изменения" : "Добавить задачу"}
      </button>
    </form>
  );
};
