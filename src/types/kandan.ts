export type Status = "todo" | "inProgress" | "done";
export type Priority  = "high" | "medium" | "low"
export type columnsTaskId = Record<Status, string[]> 
export type TasksById  = Record<string, Task>
export interface Task  {
    id: string,
    title: string,
    description?: string,
    status: Status,
    priority: Priority ; 
}

export interface ColumnConfig {
    id: Status;
    title: string;
}


export type Action = {type: "ADD_TASK", title: string} |
{type: "MOVE_LEFT", id: string} |
{type: "MOVE_RIGHT", id:string} |
{type: "DELETE_TASK", id: string} 


export interface InitialState  {
    columns: Status[];
    mockTasks:TasksById;
    columnsTaskId: columnsTaskId;
}