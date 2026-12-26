import type { ReactEventHandler, SetStateAction } from "react";

type TypeProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
};
export function Header({ searchValue, onSearchChange, onClick }: TypeProps) {
  return (
    <>
      <h1>Kanban board name</h1>
      <button onClick={onClick}> + Создать</button>
      <input
        onChange={(e) => onSearchChange(e.target.value)}
        value={searchValue}
        placeholder="Введите имя задачи"
      />
    </>
  );
}
