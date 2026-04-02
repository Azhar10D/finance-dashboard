import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { setTransactions, role } = useContext(AppContext);
  const [form, setForm] = useState({ amount: "", category: "", type: "income" });

  if (role !== "admin") return null;
  <button 
  onClick={handleAdd} 
  className="ml-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
>
  Add
</button>

  const handleAdd = () => {
    setTransactions((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: new Date().toISOString().slice(0, 10),
        amount: Number(form.amount),
        category: form.category,
        type: form.type
      }
    ]);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
      <input placeholder="Amount" onChange={(e) => setForm({ ...form, amount: e.target.value })} />
      <input placeholder="Category" onChange={(e) => setForm({ ...form, category: e.target.value })} />
      <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button onClick={handleAdd} className="ml-2 bg-blue-500 text-white px-3 py-1 rounded">Add</button>
    </div>
    
  );
  
};
export default AddTransaction;