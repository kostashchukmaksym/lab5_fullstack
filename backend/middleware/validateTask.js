export const validateTask = (req, res, next) => {
  const { title, completed } = req.body ?? {}

  if (typeof title !== 'string' || title.trim().length < 2) {
    return res.status(400).json({ message: 'Invalid title. Minimum 2 characters required.' })
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ message: 'Title is too long. Maximum 200 characters.' })
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'Field completed must be a boolean.' })
  }

  next()
}
