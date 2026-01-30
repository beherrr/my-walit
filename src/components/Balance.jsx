function Balance({ transactions }) {
  const total = transactions.reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="card text-center shadow-sm p-3 mb-3">
      <h5 className="card-title">Total Balance</h5>
      <h2 className="text-success">{total} DT</h2>
    </div>
  );
}

export default Balance;


