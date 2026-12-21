import type { ColumnConfig,Task, Action }  from "../../types/kandan"
import { Column } from "./Column"
const COLUMNS: ColumnConfig[] = [
    { id: "todo", title: "К выполнению"},
    { id: "inProgress", title: "В процессе"},
    { id: "done", title: "Сделано"}
]

interface BoardProps  {
    filteredTasks: Task[];
    dispatch: React.Dispatch<Action>;
}
export const Board = ({filteredTasks, dispatch} : BoardProps) => {

    return (
        <div className="flex ">
            {COLUMNS.map((column) => (
                <Column 
                title={column.title} 
                key={column.id}
                tasks={filteredTasks.filter((task) => task.status === column.id)}
                dispatch={dispatch}
                />
            ))}
        </div>
  
    )
}