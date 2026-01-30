function TransactionList({ transactions, onDelete }) {
  return (
    <div className="card shadow-sm p-3">
      <h5 className="mb-3">Transactions</h5>

      {transactions.length === 0 && (
        <p className="text-muted">No transactions yet</p>
      )}

      {transactions.map((t) => (
        <div
          key={t.id}
          className="d-flex justify-content-between align-items-center border-bottom py-2"
        >
          <div>
            <strong>{t.note}</strong> — {t.amount} DT
          </div>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(t.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;

