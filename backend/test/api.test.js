import test from 'node:test'
import assert from 'node:assert/strict'
import app from '../app.js'

let server
let base

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve)
  })
  base = `http://localhost:${server.address().port}`
})

test.after(() => server.close())

const send = (method, path, body, headers = {}) =>
  fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

test('health endpoint responds', async () => {
  const res = await send('GET', '/health')
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { status: 'ok' })
})

test('POST rejects short title', async () => {
  const res = await send('POST', '/api/tasks', { title: 'a' })
  assert.equal(res.status, 400)
})

test('POST rejects missing title', async () => {
  const res = await send('POST', '/api/tasks', {})
  assert.equal(res.status, 400)
})

test('POST rejects non-boolean completed', async () => {
  const res = await send('POST', '/api/tasks', { title: 'Task', completed: 'yes' })
  assert.equal(res.status, 400)
})

test('PUT rejects invalid body before touching the database', async () => {
  const res = await send('PUT', '/api/tasks/507f1f77bcf86cd799439011', { title: '' })
  assert.equal(res.status, 400)
})

test('invalid JSON gives 400', async () => {
  const res = await fetch(base + '/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{bad',
  })
  assert.equal(res.status, 400)
})

test('unknown route gives 404', async () => {
  const res = await send('GET', '/nope')
  assert.equal(res.status, 404)
})

test('CORS blocks unknown origin', async () => {
  const res = await send('GET', '/health', undefined, { Origin: 'http://evil.example' })
  assert.equal(res.status, 403)
})

test('CORS allows configured origin', async () => {
  const res = await send('GET', '/health', undefined, { Origin: 'http://localhost:3000' })
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:3000')
})
