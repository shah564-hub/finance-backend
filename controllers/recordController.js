const Record = require("../models/Record");

exports.createRecord = async (req, res) => {
  try {
    const { amount, type, category } = req.body;

    // 🔥 VALIDATION (added)
    if (!amount || !type || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: "Amount must be positive" });
    }

    const record = await Record.create({
      ...req.body,
      user: req.user.id,
    });

    res.json(record);

  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getRecords = async (req, res) => {
  try {
    const { type, category } = req.query;

    let filter = {
      user: req.user.id
    };

    if (type) {
      filter.type = type;
    }

    if (category) {
      filter.category = category;
    }

    const records = await Record.find(filter);

    res.json(records);

  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

exports.updateRecord = async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(record);
  } catch (err) {
    res.status(500).json({ msg: "Error updating record" });
  }
};