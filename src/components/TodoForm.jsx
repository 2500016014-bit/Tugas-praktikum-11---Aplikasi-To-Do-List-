import { useState } from 'react'

function TodoForm({ onAddTodo }) {
  const [inputText, setInputText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedText = inputText.trim()
    if (!trimmedText) {
      setError('Tugas tidak boleh kosong.')
      return
    }

    onAddTodo(trimmedText)
    setInputText('')
    setError('')
  }

  const handleChange = (e) => {
    setInputText(e.target.value)
    if (error && e.target.value.trim()) {
      setError('')
    }
  }

  return (
    <div className="todo-form-wrapper">
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className={`todo-input ${error ? 'input-error' : ''}`}
          placeholder="Tulis tugas baru..."
          value={inputText}
          onChange={handleChange}
          aria-label="Input tugas baru"
        />
        <button type="submit" className="btn-tambah">
          Tambah
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  )
}

export default TodoForm
