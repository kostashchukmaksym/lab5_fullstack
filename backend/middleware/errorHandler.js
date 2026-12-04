export const notFound = (req, res) => {
  res.status(404).json({ message: 'Route not found' })
}

export const errorHandler = (err, req, res, next) => {
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: err.message })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' })
  }
  console.error(err)
  res.status(500).json({ message: 'Server error' })
}
