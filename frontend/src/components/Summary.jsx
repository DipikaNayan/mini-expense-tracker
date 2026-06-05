function Summary({ summary }) {
  if (!summary) {
    return <p>Loading summary...</p>;
  }
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-500 text-white p-5 rounded-lg shadow">
          <h3 className="text-lg">Total This Month</h3>

          <p className="text-xl sm:text-3xl font-bold break-words">
            {" "}
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
            }).format(summary.totalSpentThisMonth || 0)}
          </p>
        </div>

        <div className="bg-green-500 text-white p-5 sm:p-5 rounded-lg shadow">
          <h3 className="text-lg">Highest Expense</h3>

          <p className="text-3xl font-bold">
            {" "}
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
            }).format(summary.highestExpense || 0)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Summary;
