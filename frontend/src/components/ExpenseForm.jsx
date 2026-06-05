import { useState, useEffect } from "react";
import API from "../services/api.jsx";

function ExpenseForm({ editExpense, setEditExpense, setRefresh, formRef }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (editExpense) {
      setAmount(editExpense.amount);
      setCategory(editExpense.category);
      setDate(editExpense.date.split("T")[0]);
      setNote(editExpense.note);

      formRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [editExpense]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (amount <= 0) {
      alert("Amount should be greater than zero");
      return;
    }
    if (category === "") {
      alert("Please select a category");
      return;
    }

    if (date === "") {
      alert("Please select a date");
      return;
    }
    const today = new Date();
    const selectedDate = new Date(date);

    if (selectedDate > today) {
      alert("Future date is not allowed");
      return;
    }

    try {
      const expenseData = {
        amount: Number(amount),
        category: category,
        date: date,
        note: note,
      };

      if (editExpense) {
        await API.put("/expenses/" + editExpense._id, expenseData);
        setRefresh((prev) => !prev);
        alert("Expense Updated");

        setEditExpense(null);
      } else {
        await API.post("/expenses", expenseData);
        setRefresh((prev) => !prev);

        alert("Expense Added");
      }

      setAmount("");
      setCategory("");
      setDate("");
      setNote("");
    } catch (error) {
      console.log(error);
      alert("Failed to add Expense");
    }
  }
  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-lg shadow-md mb-6"
    >
      <h2 className="text-xl font-bold mb-4">Add Expense</h2>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      >
        <option value="">Select Categories</option>
        <option value="Food">Food</option>
        <option value="Transportation">Transportation</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Medical">Medical</option>
        <option value="Rent">Rent</option>
        <option value="Grocery">Grocery</option>
        <option value="Sports">Sports</option>
        <option value="Stationary">Stationary</option>
        <option value="Other">Other</option>
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      />
      <textarea
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {editExpense ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
}

export default ExpenseForm;
