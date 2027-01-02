import type {
  Task,
  Status,
  TasksById,
  InitialState,
  User,
} from "../../src/types/kanban.ts";

export const mockTasks: TasksById = {
  "1": {
    id: "1",
    title: "Настроить Vite и Tailwind",
    description: "Развернуть шаблон и проверить сборку",
    status: "done",
    priority: "high",
    assignee: "user-1",
  },
  "2": {
    id: "2",
    title: "Сверстать карточку задачи",
    status: "inProgress",
    priority: "medium",
    deadline: "24.12.2026",
    assignee: "user-3",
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

export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "Анна Смирнова",
    role: "Frontend Developer",
  },
  {
    id: "user-2",
    name: "Максим Волков",
    role: "Backend Developer",
  },
  {
    id: "user-3",
    name: "Елена Козлова",
    role: "UI/UX Designer",
  },
  {
    id: "user-4",
    name: "Дмитрий Соколов",
    role: "Project Manager",
  },
];
