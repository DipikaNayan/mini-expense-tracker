import { useState, useEffect } from "react";
import API from "../services/api.jsx";
import { CSVLink } from "react-csv";
import { FaFileCsv } from "react-icons/fa";

function ExpenseList({
  setEditExpense,
  category,
  startDate,
  endDate,
  refresh,
  setRefresh,
}) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState([]);
  const [error, setError] = useState("");

  async function getExpenses() {
    try {
      setLoading(true);
      setError("");
      let url = "/expenses?";

      if (category) {
        url += "category=" + category + "&";
      }

      if (startDate) {
        url += "startDate=" + startDate + "&";
      }

      if (endDate) {
        url += "endDate=" + endDate + "&";
      }
      const response = await API.get(url);

      setExpenses(response.data);
    } catch (error) {
      console.log(error);
      setError("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  }
  async function deleteExpense(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?",
    );
    if (confirmDelete) {
      try {
        await API.delete("/expenses/" + id);

        setExpenses((prevExpenses) =>
          prevExpenses.filter((expense) => expense._id !== id),
        );

        setRefresh((prev) => !prev);
      } catch (error) {
        console.log(error);
      }
    }
  }

  useEffect(
    function () {
      getExpenses();
    },
    [category, startDate, endDate, refresh],
  );
  if (loading) {
    return (
      <div className="mt-5">
        <div className="flex justify-center py-10">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-5 text-center">
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    );
  }
  return (
    <div className="mt-5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <h2 className="text-2xl font-bold">All Expenses</h2>

        <CSVLink
          data={expenses}
          filename="expenses.csv"
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-xs sm:text-base font-medium px-3 sm:px-4 py-2 rounded-lg shadow-md "
        >
          <FaFileCsv size={18} />
          Export CSV
        </CSVLink>
      </div>
      <table className="min-w-[700px] w-full bg-white shadow rounded-lg overflow-hidden text-xs sm:text-base">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-1 sm:p-2">Amount</th>

            <th className="border p-1 sm:p-2">Category</th>

            <th className="border p-1 sm:p-2">Date</th>

            <th className="border p-1 sm:p-2">Note</th>
            <th className="border p-1 sm:p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="text-center py-8 text-gray-500 font-medium"
              >
                No expenses Found for the selected criteria
                <br />
                Try changing your filters or add a new expense to get started.
              </td>
            </tr>
          ) : (
            expenses.map(function (expense) {
              return (
                <tr
                  key={expense._id}
                  className="odd:bg-white even:bg-gray-50 hover:bg-gray-100"
                >
                  <td className="border p-1 sm:p-2 text-center">
                    {" "}
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(expense.amount)}
                  </td>

                  <td className="border p-1 sm:p-2 text-center">
                    {expense.category}
                  </td>

                  <td className="border p-1 sm:p-2 text-center">
                    {new Date(expense.date).toLocaleDateString("en-IN")}
                  </td>

                  <td className="border p-1 sm:p-2 text-center">
                    {expense.note}
                  </td>
                  <td className="border p-1 sm:p-2 text-center">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => deleteExpense(expense._id)}
                        className="bg-red-500 hover:bg-red-700 text-white text-xs sm:text-sm font-medium py-1 px-2 sm:px-4 rounded"
                      >
                        Delete
                      </button>

                      <button
                        onClick={() => setEditExpense(expense)}
                        className="bg-yellow-500 hover:bg-yellow-700 text-white text-xs sm:text-sm font-medium py-1 px-2 sm:px-4 rounded"
                      >
                        {" "}
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
export default ExpenseList;
