import { useState, useMemo } from 'react'

import { Header } from './components/Header/Header'
import { Board } from './components/Board/Board'
import { mockTasks } from './data/mockTasks'
import './App.css'



function App() {
  const [tasks, setTasks] = useState(mockTasks)
  const [searchValue, setSearchValue] = useState("")

  const filteredTasks = useMemo(() => 
      tasks.filter((task) => task.title.toLowerCase().includes(searchValue.toLowerCase()) )

    , [tasks, searchValue])

    console.log(filteredTasks)
  return (
    <>
      <Header searchValue={searchValue} onSearchChange={setSearchValue}  />
      <Board filteredTasks={filteredTasks}/>
    </>
  )
}

export default App
