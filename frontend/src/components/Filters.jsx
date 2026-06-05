function Filters({
  category,
  setCategory,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  handleReset,
}) {
  return (
    <div className="bg-white p-4 rounded shadow mb-5">
      <h2 className="text-xl font-bold mb-3">Filters</h2>

      <div className="flex flex-col md:flex-row gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 mr-3"
        >
          <option value="">All Categories</option>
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
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border p-2 w-full md:w-auto"
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border p-2 w-full md:w-auto"
        />
        <button
          onClick={handleReset}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded w-full md:w-auto"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Filters;
