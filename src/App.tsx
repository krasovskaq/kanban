import { useState, useMemo, act, useEffect, use } from "react";
import { Header } from "./components/Header/Header";
import { Board } from "./components/Board/Board";
import { initialMock, mockTasks } from "./data/mockTasks";
import { useReducer } from "react";
import type { Action, InitialState, SidebarState } from "./types/kanban";
import "./App.css";
import { Sidebar } from "./components/Sidebar/Sidebar.js";

function App() {
  const [state, dispatch] = useReducer(reducer, initialMock);
  const [tasks, setTasks] = useState(initialMock);
  const [users, setUsers] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [sidebarState, setSidebarState] = useState<SidebarState>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [taskRes, usersRes] = await Promise.all([
          fetch("/api/tasks"),
          fetch("/api/users"),
        ]);

        const tasksData = await taskRes.json();
        const usersData = await usersRes.json();

        setUsers(usersData);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
      }
    }
    loadData();
  }, []);

  console.log(users);
  function moveTask({
    state,
    id,
    direction,
  }: {
    state: InitialState;
    id: string;
    direction: 1 | -1;
  }): InitialState {
    const task = state.mockTasks[id];
    if (!task) return state;
    const indexStatus = state.columns.findIndex((col) => col === task.status);
    const prevStatus = state.columns[indexStatus];
    const nextStatus = state.columns[indexStatus + direction];

    return {
      ...state,
      mockTasks: {
        ...state.mockTasks,
        [task.id]: {
          ...state.mockTasks[task.id],
          status: nextStatus,
        },
      },
      columnsTaskId: {
        ...state.columnsTaskId,
        [prevStatus]: state.columnsTaskId[prevStatus].filter(
          (taskId) => taskId !== task.id,
        ),
        [nextStatus]: [state.columnsTaskId[nextStatus], task.id],
      },
    };
  }

  function reducer(state: InitialState, action: Action): InitialState {
    switch (action.type) {
      case "MOVE_LEFT":
        return moveTask({ state, id: action.id, direction: -1 });

      case "MOVE_RIGHT":
        return moveTask({ state, id: action.id, direction: 1 });

      case "DELETE_TASK":
        if (!action.id) return state;
        const { [action.id]: _, ...remainingTask } = state.mockTasks;

        return {
          ...state,
          mockTasks: remainingTask,
        };

      case "ADD_TASK":
        if (!action.payload.title) return state;
        return {
          ...state,
          mockTasks: {
            ...state.mockTasks,
            [action.payload.id]: action.payload,
          },
        };
      case "EDIT_TASK":
        if (!action.payload) return state;
        console.log(action.payload);
        return {
          ...state,
          mockTasks: {
            ...state.mockTasks,
            [action.payload.id]: action.payload,
          },
        };
      default:
        return state;
    }
  }

  const filteredTasks = useMemo(() => {
    return Object.values(state.mockTasks).filter((task) =>
      task.title.toLowerCase().includes(searchValue.toLowerCase()),
    );
  }, [state.mockTasks, searchValue]);

  console.log(filteredTasks);

  return (
    <>
      <Header
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onClick={() => {
          setIsOpen(!isOpen);
          setSidebarState({ mode: "new" });
        }}
      />
      <Board
        filteredTasks={filteredTasks}
        dispatch={dispatch}
        onEditTask={(task) => {
          setIsOpen(!isOpen);
          setSidebarState({ mode: "edit", task: task });
        }}
      />
      <Sidebar
        dispatch={dispatch}
        sidebarState={sidebarState}
        onClose={() => {
          setIsOpen(!isOpen);
          setSidebarState(null);
        }}
        isOpen={isOpen}
      ></Sidebar>
    </>
  );
}

export default App;
