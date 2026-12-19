const express = require('express')
const cors = require('cors')
const fs = require('fs')
const app = express()
app.use(cors())
app.use(express.json())
let expenses = []
try { expenses = JSON.parse(fs.readFileSync('data.json')) } catch {}
function save() { fs.writeFileSync('data.json', JSON.stringify(expenses)) }
app.get('/api/expenses', (req, res) => res.json(expenses))
app.post('/api/expenses', (req, res) => {
  const e = { id: Date.now(), ...req.body }
  expenses.push(e); save(); res.json(e)
})
app.delete('/api/expenses/:id', (req, res) => {
  expenses = expenses.filter(x => x.id != req.params.id)
  save(); res.json({ ok: true })
})
const PORT = process.env.PORT || 5001; app.listen(5001, () => console.log('Server running on port ' = PORT));