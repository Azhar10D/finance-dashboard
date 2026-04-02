import { useContext } from "react";
import { AppProvider, AppContext } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import TransactionTable from "./components/TransactionTable";
import Insights from "./pages/Insights";
import RoleSwitcher from "./components/RoleSwitcher";
import DarkToggle from "./components/DarkToggle";
import AddTransaction from "./components/AddTransaction";
<div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_70%)]"></div>
const Layout = () => {
  const { dark } = useContext(AppContext);

  return (
   <div className={
  dark
    ? "dark bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white min-h-screen"
    : "bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 min-h-screen"
}>
      <div className="p-6 space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg p-4 rounded-xl shadow">
          <div>
            <h1 className="text-3xl font-bold">💰 Finance Dashboard</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Track your financial health in real-time 🚀
            </p>
          </div>

          <div className="flex gap-3">
            <DarkToggle />
            <RoleSwitcher />
          </div>
        </div>

        <Dashboard />
        <AddTransaction />
        <TransactionTable />
        <Insights />
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}

export default App;