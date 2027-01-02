import type { Task, Action, User } from "../../types/kanban";
import type { Status } from "../../types/kanban";
import { useReducer } from "react";
interface TaskCardProps {
  task: Task;
  dispatch: React.Dispatch<Action>;
  onEditTask: (task: Task) => void;
  assignee: string;
}
export const TaskCard = ({
  task,
  dispatch,
  onEditTask,
  assignee,
}: TaskCardProps) => {
  return (
    <div key={task.id}>
      <button
        onClick={() => dispatch({ type: "DELETE_TASK", id: task.id })}
        className="cursor-pointer"
      >
        Remove
      </button>
      <button className="cursor-pointer" onClick={() => onEditTask(task)}>
        Edit
      </button>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>{assignee}</p>
      <div>{task.priority}</div>
      {task.status === "todo" ? (
        <button
          onClick={() => dispatch({ type: "MOVE_LEFT", id: task.id })}
          disabled
          className="disabled:text-gray-700 disabled:cursor-not-allowed"
        >
          ←
        </button>
      ) : (
        <button
          onClick={() => dispatch({ type: "MOVE_LEFT", id: task.id })}
          className="cursor-pointer"
        >
          ←
        </button>
      )}
      {task.status === "done" ? (
        <button
          onClick={() => dispatch({ type: "MOVE_RIGHT", id: task.id })}
          disabled
          className="disabled:text-gray-700 disabled:cursor-not-allowed"
        >
          →
        </button>
      ) : (
        <button
          onClick={() => dispatch({ type: "MOVE_RIGHT", id: task.id })}
          className="cursor-pointer"
        >
          →
        </button>
      )}
    </div>
  );
};
