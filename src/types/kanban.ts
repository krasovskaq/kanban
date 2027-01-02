export type Status = "todo" | "inProgress" | "done";
export type Priority = "high" | "medium" | "low";
export type columnsTaskId = Record<Status, string[]>;
export type TasksById = Record<string, Task>;
export type usersById = Record<string, User>;

export type SidebarProps = {
  dispatch: React.Dispatch<Action>;
  sidebarState: SidebarState;
  onClose: () => void;
  isOpen?: boolean;
  assignees: usersById;
};

export type SidebarState =
  | null
  | { mode: "new" }
  | { mode: "edit"; task: Task };
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  deadline?: string;
  assignee: string;
}

export interface ColumnConfig {
  id: Status;
  title: string;
}

export type Action =
  | { type: "ADD_TASK"; payload: Task }
  | { type: "MOVE_LEFT"; id: string }
  | { type: "MOVE_RIGHT"; id: string }
  | { type: "DELETE_TASK"; id: string }
  | { type: "EDIT_TASK"; payload: Task };

export interface InitialState {
  columns: Status[];
  mockTasks: TasksById;
  columnsTaskId: columnsTaskId;
}

export type User = {
  id: string;
  name: string;
  role: string;
};
