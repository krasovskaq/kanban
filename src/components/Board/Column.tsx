import type { Task } from "../../types/kandan"
import { TaskCard } from "../TaskCard/TaskCard"
interface ColumnProps  {
    title: string,
    tasks: Task[]
}
export function Column({title, tasks}: ColumnProps ) {

    return (
        <>
        <h1>{title}</h1>
        <ul>
            {tasks.map((task) => (
                <TaskCard task={task} />
            ))}
        </ul>
        </>
      
    )
}