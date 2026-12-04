import './App.css'
import { useEffect, useMemo, useState } from 'react'
import TodoList from './components/TodoList'
import UpdateList from './components/UpdateList'
import { createTask, deleteTask, fetchTasks, updateTask } from './api/tasksApi'

const FILTERS = [
  { value: 'all', label: 'Усі' },
  { value: 'active', label: 'Активні' },
  { value: 'done', label: 'Виконані' },
]

function App() {
  const [tasks, updateTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const load = async () => {
      try {
        updateTasks(await fetchTasks())
      } catch (err) {
        setError('Не вдалося завантажити завдання. Перевірте, чи запущено сервер.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const addTask = async (title) => {
    try {
      const task = await createTask(title)
      updateTasks((prev) => [...prev, task])
      setError('')
    } catch (err) {
      setError('Не вдалося додати завдання.')
    }
  }

  const changeTask = async (id, changes) => {
    const current = tasks.find((task) => task._id === id)
    try {
      const saved = await updateTask({ ...current, ...changes })
      updateTasks((prev) => prev.map((task) => (task._id === id ? saved : task)))
      setError('')
    } catch (err) {
      setError('Не вдалося зберегти зміни.')
    }
  }

  const editTask = (id, title) => changeTask(id, { title })

  const toggleTask = (id) => {
    const current = tasks.find((task) => task._id === id)
    changeTask(id, { completed: !current.completed })
  }

  const removeTask = async (id) => {
    try {
      await deleteTask(id)
      updateTasks((prev) => prev.filter((task) => task._id !== id))
      setError('')
    } catch (err) {
      setError('Не вдалося видалити завдання.')
    }
  }

  const doneCount = tasks.filter((task) => task.completed).length

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed)
    if (filter === 'done') return tasks.filter((task) => task.completed)
    return tasks
  }, [tasks, filter])

  return (
    <div className="container">
      <h2>Tasks list</h2>
      <p className="muted">
        Усього: {tasks.length} · Виконано: {doneCount} · Залишилось: {tasks.length - doneCount}
      </p>

      <UpdateList onAddTask={addTask} />

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? 'active' : ''}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Завантаження...</p>
      ) : (
        <TodoList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={removeTask}
        />
      )}
    </div>
  )
}

export default App
