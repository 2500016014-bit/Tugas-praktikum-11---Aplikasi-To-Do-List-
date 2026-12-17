function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </span>
      </label>
      <button
        type="button"
        className="btn-hapus"
        onClick={() => onDeleteTodo(todo.id)}
      >
        Hapus
      </button>
    </li>
  )
}

export default TodoItem
