const Record = require("../models/Record"); // ✅ ADD THIS

exports.getSummary = async (req, res) => {
  try {
    const { month } = req.query;

    let filter = {
      user: req.user.id,
    };

    if (month) {
      const start = new Date(`${month}-01`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);

      filter.date = {
        $gte: start,
        $lt: end,
      };
    }

    const records = await Record.find(filter);

    let income = 0;
    let expense = 0;

    records.forEach((r) => {
      if (r.type === "income") income += r.amount;
      else expense += r.amount;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    });

  } catch (err) {
    res.status(500).json({ msg: "Error fetching summary" });
  }
};
exports.getCategoryBreakdown = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user.id });

    let result = {};

    records.forEach((r) => {
      if (!result[r.category]) {
        result[r.category] = 0;
      }
      result[r.category] += r.amount;
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ msg: "Error fetching category data" });
  }
};
exports.getRecent = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(5);

    res.json(records);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching recent records" });
  }
};