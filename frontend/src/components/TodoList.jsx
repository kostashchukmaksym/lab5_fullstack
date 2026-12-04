import TodoItem from './TodoItem'

function TodoList({ tasks = [], onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p className="muted">Завдань немає.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TodoItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
