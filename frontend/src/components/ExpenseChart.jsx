import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function ExpenseChart({ summary }) {
  if (!summary) {
    return <p>Loading Chart...</p>;
  }

  const chartData = Object.entries(summary.categoryTotals || {}).map(
    ([category, amount]) => ({
      category,
      amount,
    }),
  );

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#A855F7",
    "#EC4899",
    "#14B842",
    "#FFBA98",
    "#FFFF00",
    " #FF0000",
  ];

  return (
    <div className="bg-white p-5 rounded-lg shadow mb-6 min-w-0">
      <h2 className="text-xl font-bold mb-4">Expense By Category</h2>

      <div className="w-full h-[350px]  ">
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="category"
              outerRadius={100}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                }).format(value)
              }
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;
