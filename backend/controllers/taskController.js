import mongoose from 'mongoose'
import { Task } from '../models/Task.js'

const pick = ({ title, completed }) => {
  const data = { title: title.trim() }
  if (completed !== undefined) data.completed = completed
  return data
}

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: 1 })
    res.json(tasks)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const createTask = async (req, res) => {
  try {
    const task = await Task.create(pick(req.body))
    res.status(201).json(task)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid id' })
    }

    const updated = await Task.findByIdAndUpdate(id, pick(req.body), {
      new: true,
      runValidators: true,
    })

    if (!updated) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json(updated)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid id' })
    }

    const deleted = await Task.findByIdAndDelete(id)

    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' })
    }

    res.json({ message: 'Task deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
