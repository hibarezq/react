import { useState } from 'react'
import './App.css'
import TodoList from './components/TodoList'
import { TodoProvider } from './context/TodoContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TodoProvider>
        <TodoList />
      </TodoProvider>
    </>
  )
}

export default App
