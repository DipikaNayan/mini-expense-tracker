const express = require("express");
const connectDB = require("./config/db.js");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const expenseRoutes = require("./routes/expenseRoutes");
connectDB();
const app = express();
//app.use(cors());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(express.json());
app.use("/api/expenses", expenseRoutes);
app.get("/", function (req, res) {
  res.send("Expense Tracker API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, function () {
  console.log("Server is running on port " + PORT);
});
