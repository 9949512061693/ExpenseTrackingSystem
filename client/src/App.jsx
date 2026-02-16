import React from "react";
import Header from "./components/Header";
import TransactionList from "./components/TransactionList";
import Model from "./components/Model";
import Login from "./components/Login";
import Register from "./components/Register";

import { fetchExpenses, createExpense } from "./api";

function App() {
  const [user, setUser] = React.useState(null);
  const [showRegister, setShowRegister] = React.useState(false);
  const [expenses, setExpenses] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);

  React.useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setUser(true);
  }, []);

  React.useEffect(() => {
    if (user) {
      loadExpenses();
    }
  }, [user]);

  const loadExpenses = async () => {
    try {
      const res = await fetchExpenses();
      setExpenses(res || []); 
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreateExpense = async (data) => {
    try {
      await createExpense(data);
      setShowModal(false);
      loadExpenses();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  if (!user) {
    return showRegister ? (
      <Register
        onRegister={() => setUser(true)}
        goToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={() => setUser(true)}
        goToRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      <Header
        onLogout={handleLogout}
        onAddExpense={() => setShowModal(true)}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <TransactionList expenses={expenses} />
      </div>

      {showModal && (
        <Model
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateExpense}
        />
      )}
    </div>
  );
}

export default App;