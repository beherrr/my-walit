import { useState } from "react";

function TransactionForm({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!amount || !note) return;

    onAdd({
      id: Date.now(),
      amount: Number(amount),
      note,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    });

    setAmount("");
    setNote("");
  };

  return (
    <div className="card shadow-sm p-3 mb-3">
      <h5 className="mb-3">Add Transaction</h5>
      <form onSubmit={submit}>
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button className="btn btn-primary w-100">Add</button>
      </form>
    </div>
  );
}

export default TransactionForm;



