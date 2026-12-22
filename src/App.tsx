import { useState, useMemo } from 'react'
import { Header } from './components/Header/Header'
import { Board } from './components/Board/Board'
import { initialMock } from './data/mockTasks'
import { useReducer } from "react"
import type { Action, InitialState, Task } from './types/kandan'
import './App.css'
import { Sidebar } from './components/Sidebar/Sidebar.js'


function App() {
  const [state, dispatch] = useReducer(reducer, initialMock )
  const [tasks, setTasks] = useState(initialMock)
  const [searchValue, setSearchValue] = useState("")
  

  function reducer(state: InitialState, action: Action) : InitialState  {
    let task = state.mockTasks[action.id]  ;
     let currIndex = state.columns.findIndex((col) => col === task.status)  ;
    switch (action.type) {
      case ("MOVE_LEFT"):
      if (!task) return state;
        return {
          ...state,
          mockTasks: {
            ...state.mockTasks,
            [action.id]: { ...task, status: state.columns[currIndex - 1]}
          }
        };
        break;
      
        case ("MOVE_RIGHT"):
        
            if (!task) return state;
            return {
              ...state, 
              mockTasks: {
                ...state.mockTasks,
                [action.id]: {...task, status: state.columns[currIndex + 1]}
              }
            }
            break;
          case("DELETE_TASK"):
              if (!task) return state;
              const { [action.id]:_ , ...remainingTask} = state.mockTasks;

              return {
                ...state,
                mockTasks: remainingTask,
              }
            break;
          case("ADD_TASK"):
              if (!action.title) return state;
              console.log("таск добавлен")
              return {
                ...state,
                mockTasks: {
                ...state.mockTasks,
                ["id"]: {id: "id",title: action.title, status:"done", priority:"low"}}
              }
              break;

         default:
      return state;
        
    }
  }
  const filteredTasks = useMemo(() => {
 
     return Object.values(state.mockTasks).filter((task) => task.title.toLowerCase().includes(searchValue.toLowerCase()) )

  }, [state.mockTasks, searchValue]);

    console.log(filteredTasks)

  
  return (
    <>
      <Header searchValue={searchValue} onSearchChange={setSearchValue}  />
      <Board filteredTasks={filteredTasks} dispatch={dispatch}/>
      <Sidebar dispatch={dispatch}></Sidebar>
    </>
  )
}

export default App
