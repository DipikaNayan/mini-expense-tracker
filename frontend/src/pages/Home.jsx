import Summary from "../components/Summary";
import Filters from "../components/Filters";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import { useEffect, useState, useRef } from "react";
import API from "../services/api";
import ExpenseChart from "../components/ExpenseChart";

function Home() {
  const [editExpense, setEditExpense] = useState(null);
  const [summary, setSummary] = useState(null);
  const [category, setCategory] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [refresh, setRefresh] = useState(false);

  const formRef = useRef(null);

  function handleReset() {
    setCategory("");
    setStartDate("");
    setEndDate("");
  }

  async function getSummary() {
    try {
      const response = await API.get("/expenses/summary");
      setSummary(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(
    function () {
      getSummary();
    },
    [refresh],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-4xl font-bold text-center mb-6">Expense Tracker</h1>

      <Summary summary={summary} />
      <ExpenseChart summary={summary} />

      <Filters
        category={category}
        setCategory={setCategory}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        handleReset={handleReset}
      />

      <ExpenseForm
        editExpense={editExpense}
        setEditExpense={setEditExpense}
        setRefresh={setRefresh}
        formRef={formRef}
      />

      <ExpenseList
        setEditExpense={setEditExpense}
        category={category}
        startDate={startDate}
        endDate={endDate}
        refresh={refresh}
        setRefresh={setRefresh}
      />
    </div>
  );
}

export default Home;
