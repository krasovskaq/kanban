import { useState, useMemo } from 'react'
import { Header } from './components/Header/Header'
import { Column } from './components/Column/Column'
import { mockTasks } from './data/mockTasks'
import './App.css'



function App() {
  const [tasks, setTasks] = useState(mockTasks)
  const [searchValue, setSearchValue] = useState("")

    const filteredTasks = () => useMemo(() => {
      tasks.filter((task) => task.title.toLowerCase() === searchValue.toLowerCase())

    }, [tasks, searchValue])

  return (
    <>
      <Header searchValue={searchValue} onSearchChange={setSearchValue}  />
      <Column />
    </>
  )
}

export default App
