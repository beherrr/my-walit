function Journal({ transactions }) {
  return (
    <div className="card shadow-sm p-3 mb-3">
      <h5 className="mb-3">Journal 📒</h5>
      {transactions.length === 0 && <p className="text-muted">No journal entries yet</p>}

      {transactions
        .slice()
        .reverse()
        .map((t) => (
          <div
            key={t.id}
            className="border rounded p-2 mb-2 d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{t.note}</strong>
              <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                {t.date} — {t.time}
              </div>
            </div>
            <div>{t.amount} DT</div>
          </div>
        ))}
    </div>
  );
}

export default Journal;


