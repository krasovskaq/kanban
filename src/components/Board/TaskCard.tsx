import type { Task, Action } from "../../types/kandan";
import type { Status } from "../../types/kandan";
import { useReducer } from "react";
interface TaskCardProps {
  task: Task;
  dispatch: React.Dispatch<Action>;
  onEditTask: (task: Task) => void;
}
export const TaskCard = ({ task, dispatch, onEditTask }: TaskCardProps) => {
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
