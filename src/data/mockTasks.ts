import type { Task, Status, TasksById, InitialState } from "../types/kandan.ts";

export const mockTasks: TasksById = {
  "1": {
    id: "1",
    title: "Настроить Vite и Tailwind",
    description: "Развернуть шаблон и проверить сборку",
    status: "done",
    priority: "high",
  },
  "2": {
    id: "2",
    title: "Сверстать карточку задачи",
    status: "inProgress",
    priority: "medium",
    deadline: "24.12.2026",
  },
};

const columns: Status[] = ["todo", "inProgress", "done"];

const columnsTaskId = {
  todo: ["1"],
  inProgress: ["2"],
  done: [],
};

export const initialMock: InitialState = {
  columns,
  mockTasks,
  columnsTaskId,
};
