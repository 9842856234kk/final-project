import Result from "../models/Result.js";

// SAVE ALL RESULTS
export const saveAllResults = async (req, res) => {
  try {
    console.log("🔥 API HIT SUCCESS"); // ✅ MUST PRINT

    const results = req.body;
    console.log("📥 Incoming Data:", results);

    if (!Array.isArray(results) || results.length === 0) {
      return res.status(400).json({ message: "No results to save" });
    }

    const saved = await Result.insertMany(results);

    console.log("✅ Inserted:", saved.length);

    res.status(201).json({
      success: true,
      message: "Results saved successfully",
    });
  } catch (err) {
    console.error("❌ Save Error:", err);
    res.status(500).json({ message: err.message });
  }
};
// GET ALL RESULTS OR FILTERED
export const getAllResults = async (req, res) => {
  try {
    const { class: cls, section, subject, term, teacherId } = req.query;

    const filter = {};
    if (cls) filter.class = cls;
    if (section) filter.section = section;
    if (subject) filter.subject = subject;
    if (term) filter.term = term;
    if (teacherId) filter.teacherId = teacherId;

    const results = await Result.find(filter).sort({ createdAt: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE RESULT
export const updateResult = async (req, res) => {
  try {
    const updated = await Result.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE RESULT
export const deleteResult = async (req, res) => {
  try {
    await Result.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE MULTIPLE RESULTS
export const deleteMultipleResults = async (req, res) => {
  try {
    const { ids } = req.body;
    await Result.deleteMany({ _id: { $in: ids } });
    res.json({ message: "Records deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
