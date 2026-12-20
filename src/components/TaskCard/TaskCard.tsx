import type { Task } from "../../types/kandan"

interface TaskCardProps  {
    task: Task
}
export const TaskCard = ({task} : TaskCardProps) => {

    return (
        <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div>{task.priority}</div>
            <button>←</button>
              <button>→</button>
        </div>
    )
}