import type { Task, Action } from "../../types/kandan";
import { TaskCard } from "./TaskCard";
interface ColumnProps {
  title: string;
  tasks: Task[];
  dispatch: React.Dispatch<Action>;
  onEditTask: (task: Task) => void;
}
export function Column({ title, tasks, dispatch, onEditTask }: ColumnProps) {
  return (
    <div className="flex flex-col">
      <h1>{title}</h1>
      <ul>
        {tasks.map((task) => (
          <TaskCard task={task} dispatch={dispatch} onEditTask={onEditTask} />
        ))}
      </ul>
    </div>
  );
}
