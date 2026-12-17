import { useState, useEffect } from 'react'

function App() {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [list, setList] = useState([])
  const [budget, setBudget] = useState(5000)
  const [search, setSearch] = useState('')

  const total = list.reduce((s, x) => s + Number(x.amount), 0)
  const left = budget - total
  const cats = ['Food', 'Travel', 'Shopping', 'Bills', 'Other']
  const filtered = list.filter(x => x.title.toLowerCase().includes(search.toLowerCase()))

  useEffect(() => {
    fetch('http://localhost:5001/api/expenses')
      .then(r => r.json())
      .then(setList)
  }, [])

  async function add() {
    if (!title || !amount) return
    const date = new Date().toLocaleDateString('en-IN')
    const r = await fetch('http://localhost:5001/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, amount, category, date })
    })
    setList([...list, await r.json()])
    setTitle('')
    setAmount('')
  }

  async function del(id) {
    await fetch('http://localhost:5001/api/expenses/' + id, { method: 'DELETE' })
    setList(list.filter(x => x.id !== id))
  }

  return (
    <div>
      <h1>ExpenseIQ</h1>
      <h2>Total Expense: Rs {total}</h2>

      <p><span>Monthly Budget</span>
        <input style={{ width: '100px', margin: 0 }} type="number" value={budget} onChange={e => setBudget(e.target.value)} />
      </p>
      <p><span>{left >= 0 ? 'Remaining' : 'Over Budget'}</span>
        <b style={{ color: left >= 0 ? 'green' : 'red' }}>Rs {Math.abs(left)}</b>
      </p>

      {cats.map(c => {
        const t = list.filter(x => x.category === c).reduce((s, x) => s + Number(x.amount), 0)
        return t > 0 && <p key={c}><span>{c}</span><b>Rs {t}</b></p>
      })}

      <input placeholder="Expense name" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        {cats.map(c => <option key={c}>{c}</option>)}
      </select>
      <button onClick={add}>Add Expense</button>

      <input placeholder="Search expense..." value={search} onChange={e => setSearch(e.target.value)} />

      {filtered.map(x => (
        <p key={x.id}>
          <span>{x.title} ({x.category}) - Rs {x.amount} {x.date ? '| ' + x.date : ''}</span>
          <button onClick={() => del(x.id)}>Delete</button>
        </p>
      ))}
    </div>
  )
}

export default App