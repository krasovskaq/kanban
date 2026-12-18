import type { SetStateAction } from "react"

type TypeProps = {
    searchValue: string,
    onSearchChange: (value: string) => void
}
export function Header({searchValue, onSearchChange} : TypeProps) {


    return (
        <>
        <h1>Kanban board name</h1>
        <button> + Создать</button>
        <input onChange={ (e) => onSearchChange(e.target.value)} value={searchValue} placeholder="Введите имя задачи" />
        </>
    )
}