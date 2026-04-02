import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, setTransactions, role } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) => t.category.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
      <input placeholder="Search..." className="mb-2" onChange={(e) => setSearch(e.target.value)} />
      <table className="w-full">
        <thead>
          <tr>
            <th>Date</th><th>Amount</th><th>Category</th><th>Type</th>
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filtered.map((t) => (
          <tr className="border-b hover:bg-blue-50 dark:hover:bg-gray-700 transition">
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
              {role === "admin" && (
                <td>
                  <button onClick={() => handleDelete(t.id)} className="text-red-500">Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default TransactionTable;