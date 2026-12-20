export type Status = "todo" | "in-progress" | "done";
export type Priority  = "high" | "medium" | "low"
export interface Task  {
    id: number,
    title: string,
    description?: string,
    status: Status,
    priority: Priority ; 
}

export interface ColumnConfig {
    id: Status;
    title: string;
}