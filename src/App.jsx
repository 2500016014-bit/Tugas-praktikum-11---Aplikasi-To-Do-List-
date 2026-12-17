import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('semua')

  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTodos((prevTodos) => [...prevTodos, newTodo])
  }

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed
    if (filter === 'selesai') return todo.completed
    return true
  })

  const totalTodos = todos.length
  const completedTodos = todos.filter((todo) => todo.completed).length

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Aplikasi To-Do List</h1>
        <p className="app-subtitle">Kelola daftar tugas harian Anda</p>
      </header>

      <TodoForm onAddTodo={handleAddTodo} />

      <div className="todo-controls">
        <div className="todo-stats">
          <span>
            Total: <strong>{totalTodos}</strong>
          </span>
          <span>
            Selesai: <strong>{completedTodos}</strong>
          </span>
        </div>

        <div className="filter-group" role="group" aria-label="Filter tugas">
          <button
            type="button"
            className={`filter-btn ${filter === 'semua' ? 'active' : ''}`}
            onClick={() => setFilter('semua')}
          >
            Semua
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'aktif' ? 'active' : ''}`}
            onClick={() => setFilter('aktif')}
          >
            Aktif
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'selesai' ? 'active' : ''}`}
            onClick={() => setFilter('selesai')}
          >
            Selesai
          </button>
        </div>
      </div>

      <TodoList
        todos={filteredTodos}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </div>
  )
}

export default App
