import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import { LineChartComp, PieChartComp } from "../components/Charts";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions.filter((t) => t.type === "income");
  const expense = transactions.filter((t) => t.type === "expense");

  const totalIncome = income.reduce((a, t) => a + t.amount, 0);
  const totalExpense = expense.reduce((a, t) => a + t.amount, 0);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard title="Income" value={totalIncome} />
        <SummaryCard title="Expense" value={totalExpense} />
        <SummaryCard title="Balance" value={totalIncome - totalExpense} />
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        <LineChartComp data={transactions} />
        <PieChartComp data={expense} />
      </div>
    </div>
  );
};
export default Dashboard;
