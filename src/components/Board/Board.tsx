import type { ColumnConfig, Task, Action, usersById } from "../../types/kanban";
import { Column } from "./Column";
const COLUMNS: ColumnConfig[] = [
  { id: "todo", title: "К выполнению" },
  { id: "inProgress", title: "В процессе" },
  { id: "done", title: "Сделано" },
];

interface BoardProps {
  filteredTasks: Task[];
  dispatch: React.Dispatch<Action>;
  onEditTask: (task: Task) => void;
  assignees: usersById;
}
export const Board = ({
  filteredTasks,
  dispatch,
  onEditTask,
  assignees,
}: BoardProps) => {
  return (
    <div className="flex ">
      {COLUMNS.map((column) => (
        <Column
          title={column.title}
          key={column.id}
          tasks={filteredTasks.filter((task) => task.status === column.id)}
          dispatch={dispatch}
          onEditTask={onEditTask}
          assignees={assignees}
        />
      ))}
    </div>
  );
};
