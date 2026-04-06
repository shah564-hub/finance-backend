const Record = require("../models/Record");

// 🔹 Get dashboard summary
const getDashboard = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user.id });

    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach((r) => {
      if (r.type === "income") {
        totalIncome += r.amount;
      } else {
        totalExpense += r.amount;
      }
    });

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// 🔹 Get category-wise data
const getCategories = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user.id });

    const categories = {};

    records.forEach((r) => {
      if (!categories[r.category]) {
        categories[r.category] = 0;
      }
      categories[r.category] += r.amount;
    });

    res.json(categories);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// 🔹 Get recent transactions
const getRecent = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(5);

    res.json(records);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  getDashboard,
  getCategories,
  getRecent,
};