import { useState } from 'react'

function TodoItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  const startEdit = () => {
    setDraft(task.title)
    setIsEditing(true)
  }

  const save = (e) => {
    e.preventDefault()
    if (draft.trim()) {
      onEdit(task._id, draft.trim())
      setIsEditing(false)
    }
  }

  if (isEditing) {
    return (
      <li className="task">
        <form className="edit-form" onSubmit={save}>
          <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit">Зберегти</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Скасувати
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className="task">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task._id)}
        aria-label={`Виконано: ${task.title}`}
      />
      <span className={task.completed ? 'title done' : 'title'}>{task.title}</span>
      <button onClick={startEdit}>Редагувати</button>
      <button className="danger" onClick={() => onDelete(task._id)}>
        Видалити
      </button>
    </li>
  )
}

export default TodoItem
