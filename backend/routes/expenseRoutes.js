const express = require("express");
const router = express.Router();

const expenseController = require("../controllers/expenseController.js");

router.post("/", expenseController.addExpense);
router.get("/summary", expenseController.getSummary);
router.get("/", expenseController.getExpenses);
router.put("/:id", expenseController.updateExpense);
router.delete("/:id", expenseController.deleteExpense);

module.exports = router;
