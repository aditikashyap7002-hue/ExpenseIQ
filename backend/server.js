const express = require('express')
const cors = require('cors')
const { MongoClient } = require('mongodb')
const app = express()
app.use(cors())
app.use(express.json())

let expenses

app.get('/api/expenses', async (req, res) => {
  const list = await expenses.find({}).sort({ id: 1 }).toArray()
  res.json(list)
})

app.post('/api/expenses', async (req, res) => {
  const e = { id: Date.now(), ...req.body }
  await expenses.insertOne({ _id: e.id, ...e })
  res.json(e)
})

app.delete('/api/expenses/:id', async (req, res) => {
  await expenses.deleteOne({ _id: Number(req.params.id) })
  res.json({ ok: true })
})

const PORT = process.env.PORT || 5001

MongoClient.connect(process.env.MONGODB_URI)
  .then(client => {
    expenses = client.db('expenseiq').collection('expenses')
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log('Server running on ' + PORT))
  })
  .catch(err => console.log('MongoDB error:', err.message))