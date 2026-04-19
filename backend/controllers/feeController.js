import Fee from "../models/Fee.js";

/* ---------------- GET ALL ---------------- */
export const getAllFees = async (req, res) => {
  try {
    const fees = await Fee.find().sort({ createdAt: -1 });

    // Calculate totalFee and due for each student
    const feesWithSummary = fees.map((f) => ({
      ...f._doc,
      totalFee: f.totalFee || 15000, // default if not stored
      due: (f.totalFee || 15000) - f.amount,
    }));

    res.status(200).json(feesWithSummary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ---------------- SEARCH BY STUDENT ---------------- */
export const searchFeeByStudent = async (req, res) => {
  try {
    const { studentId } = req.query;

    if (!studentId) {
      return res.status(400).json({ message: "Student ID required" });
    }

    const history = await Fee.find({ studentId }).sort({ createdAt: 1 });

    if (history.length === 0) {
      return res.status(404).json({ message: "No fee records found" });
    }

    const paidAmount = history.reduce((s, h) => s + h.amount, 0);
    const TOTAL_FEE = history[0].totalFee || 15000; // get totalFee from first record

    res.status(200).json({
      studentId,
      totalFee: TOTAL_FEE,
      paidAmount,
      dueAmount: TOTAL_FEE - paidAmount,
      history,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ---------------- ADD FEE ---------------- */
export const addFee = async (req, res) => {
  try {
    const { studentId, title, month, amount, totalFee } = req.body;

    if (!studentId || !month || !amount) {
      return res.status(400).json({
        success: false,
        message: "Student ID, Month and Amount are required",
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    const alreadyPaid = await Fee.findOne({ studentId, month });

    if (alreadyPaid) {
      return res.status(400).json({
        success: false,
        message: "Fee already paid for this month",
      });
    }

    const fee = await Fee.create({
      studentId,
      title: title || "General Fee",
      month,
      amount,
      totalFee: totalFee || 15000, // store totalFee
    });

    res.status(201).json({
      success: true,
      data: fee,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};

/* ---------------- UPDATE ---------------- */
export const updateFee = async (req, res) => {
  try {
    const { studentId, month, amount, totalFee } = req.body;

    const updated = await Fee.findByIdAndUpdate(
      req.params.id,
      { studentId, month, amount, totalFee },
      { new: true },
    );

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ---------------- DELETE ---------------- */
export const deleteFee = async (req, res) => {
  try {
    await Fee.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ---------------- GET BY STUDENT ---------------- */
export const getFeesByStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const history = await Fee.find({ studentId: id }).sort({
      createdAt: -1,
    });

    const totalFee = history.length > 0 ? history[0].totalFee : 15000;
    const paidAmount = history.reduce((sum, f) => sum + f.amount, 0);
    const dueAmount = totalFee - paidAmount;

    res.status(200).json({
      success: true,
      totalFee,
      paidAmount,
      dueAmount,
      data: history,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
