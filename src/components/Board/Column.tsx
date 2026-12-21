import type { Task, Action } from "../../types/kandan"
import { TaskCard } from "../TaskCard/TaskCard"
interface ColumnProps  {
    title: string,
    tasks: Task[]
    dispatch: React.Dispatch<Action>
}
export function Column({title, tasks, dispatch}: ColumnProps ) {

    return (
        <div className="flex flex-col" >
        <h1>{title}</h1>
        <ul>
            {tasks.map((task) => (
                <TaskCard task={task} dispatch={dispatch} />
            ))}
        </ul>
        </div>
      
    )
}