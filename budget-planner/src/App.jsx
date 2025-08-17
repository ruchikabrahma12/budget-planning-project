import { useState } from 'react'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState([])
  const [text, setText] = useState("")
  const[amount, setAmount] = useState("")

  const addTransaction = (e)=> {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
  };

   const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);
  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);


  return (
    <>
      <div className='container'>
        <h1>Budget Planner</h1>
        
      <div className="balance-box">
        <h2>Your Balance</h2>
        <h3>₹{total}</h3>
      </div>

     
      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="plus">+₹{income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="minus">-₹{expense}</p>
        </div>
      </div>
        <form onSubmit={addTransaction} className="form">
        <input
          type="text"
          placeholder="Enter description..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Transaction</button>
      </form>

      <h2>Transactions</h2>
      <ul>
        {transactions.map((t) => (
          <li key={t.id}
          style={{color: t.amount > 0 ? "green" : "red"}}>
            {t.text} — ₹{t.amount}
             <button onClick={() => deleteTransaction(t.id)}>❌</button>
          </li>
        ))}
      </ul>
      </div>
    </>
  )
}

export default App
