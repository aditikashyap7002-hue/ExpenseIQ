import { useState, useEffect } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5001'

export default function App() {
  const [list, setList] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')

  useEffect(() => {
    fetch(API + '/api/expenses')
      .then(r => r.json())
      .then(data => setList(Array.isArray(data) ? data : []))
      .catch(() => setList([]))
  }, [])

  async function add() {
    if (!title || !amount) return
    const date = new Date().toLocaleDateString('en-IN')
    const r = await fetch(API + '/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, amount: Number(amount), category, date })
    })
    const saved = await r.json()
    setList([...list, saved])
    setTitle('')
    setAmount('')
  }

  async function del(id) {
    await fetch(API + '/api/expenses/' + id, { method: 'DELETE' })
    setList(list.filter(x => x._id !== id && x.id !== id))
  }

  const total = list.reduce((sum, x) => sum + Number(x.amount || 0), 0)

  return (
    <div style={{ maxWidth: 500, margin: '30px auto', fontFamily: 'sans-serif', padding: 20 }}>
      <h1>Expense Tracker</h1>
      <h3>Total: Rs. {total}</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 10, marginBottom: 10 }}
      />
      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 10, marginBottom: 10 }}
      />
      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 10, marginBottom: 10 }}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Other</option>
      </select>
      <button onClick={add} style={{ width: '100%', padding: 10, cursor: 'pointer' }}>
        Add Expense
      </button>

      <div style={{ marginTop: 20 }}>
        {list.map(x => (
          <div
            key={x._id || x.id}
            style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #ddd' }}
          >
            <span>
              {x.title} - {x.category} - {x.date}
            </span>
            <span>
              Rs. {x.amount}{' '}
              <button onClick={() => del(x._id || x.id)}>Delete</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}