import type { Task, Action, usersById } from "../../types/kanban";
import { TaskCard } from "./TaskCard";
interface ColumnProps {
  title: string;
  tasks: Task[];
  dispatch: React.Dispatch<Action>;
  onEditTask: (task: Task) => void;
  assignees: usersById;
}
export function Column({
  title,
  tasks,
  dispatch,
  onEditTask,
  assignees,
}: ColumnProps) {
  return (
    <div className="flex flex-col">
      <h1>{title}</h1>
      <ul>
        {tasks.map((task) => (
          <TaskCard
            task={task}
            dispatch={dispatch}
            onEditTask={onEditTask}
            assignee={assignees[task.assignee].name}
          />
        ))}
      </ul>
    </div>
  );
}
