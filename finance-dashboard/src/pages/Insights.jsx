import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const totals = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.keys(totals).length
    ? Object.keys(totals).reduce((a, b) => (totals[a] > totals[b] ? a : b))
    : "No Data";

  return (
   <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-xl shadow-lg">
  <h2 className="text-lg">Highest Spending Category</h2>
  <p className="text-2xl font-bold mt-2">{highest}</p>
</div>
  );
};

export default Insights;