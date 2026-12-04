import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
})

export async function fetchTasks() {
  const res = await client.get('/tasks')
  return res.data
}

export async function createTask(title) {
  const res = await client.post('/tasks', { title, completed: false })
  return res.data
}

export async function updateTask(task) {
  const res = await client.put(`/tasks/${task._id}`, {
    title: task.title,
    completed: task.completed,
  })
  return res.data
}

export async function deleteTask(id) {
  await client.delete(`/tasks/${id}`)
}
