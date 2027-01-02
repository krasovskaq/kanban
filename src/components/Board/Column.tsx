import type { Task, Action, usersById } from "../../types/kanban";
import { TaskCard } from "./TaskCard";
interface ColumnProps {
  title: string;
  tasks: Task[];
  dispatch: React.Dispatch<Action>;
  onEditTask: (task: Task) => void;
  executors: usersById;
}
export function Column({
  title,
  tasks,
  dispatch,
  onEditTask,
  executors,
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
            executor={executors[task.executor].name}
          />
        ))}
      </ul>
    </div>
  );
}
