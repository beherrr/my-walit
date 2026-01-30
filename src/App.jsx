import { useState } from "react";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Journal from "./components/Journal";

// import image
import bgImage from "./assets/man-5932703_1280.jpg";

function App() {
  const [transactions, setTransactions] = useState([]);

  // Add transaction
  const addTransaction = (tx) => {
    setTransactions([...transactions, tx]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };
  

  return (
    
    <div
      className="d-flex flex-column justify-content-center align-items-center min-vh-100"
      style={{
        padding: "20px",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white", // text will be readable
      }}
    >
      <h1 className="text-white mb-4 text-center">Wallet App 💰</h1>

      <div className="w-100" style={{ maxWidth: "600px" }}>
        <Balance transactions={transactions} />

        <TransactionForm onAdd={addTransaction} />

        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />

        <Journal transactions={transactions} />
        
      </div>
    </div>
  );
}

export default App;



