import type { ColumnConfig,Task }  from "../../types/kandan"
import { Column } from "./Column"
const COLUMNS: ColumnConfig[] = [
    { id: "todo", title: "К выполнению"},
    {id: "in-progress", title: "В процессе"},
    {id: "done", title: "Сделано"}
]

interface BoardProps  {
    filteredTasks: Task[];
}
export const Board = ({filteredTasks} : BoardProps) => {

    return (
        <div>
            {COLUMNS.map((column) => (
                <Column 
                title={column.title} 
                key={column.id}
                tasks={filteredTasks.filter((task) => task.status === column.id)}
                />
            ))}
        </div>
  
    )
}