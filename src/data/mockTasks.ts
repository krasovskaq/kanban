import type { Task } from "../types/kandan.ts";

export const mockTasks: Task[] = [
  {
    id: 1,
    title: "Настроить Vite и Tailwind",
    description: "Развернуть шаблон и проверить сборку",
    status: "done",
    priority: "high",
  },
  {
    id: 2,
    title: "Сверстать карточку задачи",
    status: "in-progress",
    priority: "medium",
  },
];
