const Expense = require("../models/Expense.js");

async function addExpense(req, res) {
  try {
    const amount = req.body.amount;
    const category = req.body.category;
    const date = req.body.date;
    const note = req.body.note;

    const expense = await Expense.create({
      amount: amount,
      category: category,
      date: date,
      note: note,
    });
    if (!amount || amount <= 0) {
      return res.status(400).json({
        message: "Amount must be greater than 0",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required",
      });
    }

    const today = new Date();
    const selectedDate = new Date(date);

    if (selectedDate > today) {
      return res.status(400).json({
        message: "Future dates are not allowed",
      });
    }

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getExpenses(req, res) {
  try {
    let filter = {};

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.startDate && req.query.endDate) {
      filter.date = {
        $gte: new Date(req.query.startDate),
        $lte: new Date(req.query.endDate),
      };
    }

    const expenses = await Expense.find(filter);

    expenses.sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

async function updateExpense(req, res) {
  try {
    const id = req.params.id;

    const amount = req.body.amount;
    const category = req.body.category;
    const date = req.body.date;
    const note = req.body.note;

    const updatedExpense = await Expense.findByIdAndUpdate(
      id,
      {
        amount: amount,
        category: category,
        date: date,
        note: note,
      },
      {
        new: true,
      },
    );

    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function deleteExpense(req, res) {
  try {
    const id = req.params.id;

    const expense = await Expense.findById(id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    await Expense.findByIdAndDelete(id);

    res.status(200).json({
      message: "Expense Deleted Successfully",
    });
  } catch (error) {
    console.log(error.message);
  }
}

async function getSummary(req, res) {
  try {
    const expenses = await Expense.find();
    let totalSpentThisMonth = 0;
    let highestExpense = 0;
    let categoryTotals = {};

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    for (let i = 0; i < expenses.length; i++) {
      const expense = expenses[i];

      const expenseDate = new Date(expense.date);

      if (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      ) {
        totalSpentThisMonth = totalSpentThisMonth + expense.amount;
      }

      if (expense.amount > highestExpense) {
        highestExpense = expense.amount;
      }
      if (categoryTotals[expense.category]) {
        categoryTotals[expense.category] =
          categoryTotals[expense.category] + expense.amount;
      } else {
        categoryTotals[expense.category] = expense.amount;
      }
    }
    res.status(200).json({
      totalSpentThisMonth: totalSpentThisMonth,
      highestExpense: highestExpense,
      categoryTotals: categoryTotals,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  getSummary,
};
