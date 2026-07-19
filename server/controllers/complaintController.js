const Complaint = require("../models/Complaint");

// Register Complaint
const createComplaint = async (req, res) => {
  try {
    const { title, category, description, email } = req.body;

    const complaint = new Complaint({
      title,
      category,
      description,
      email
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint Registered Successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get Complaints
const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find();

    res.json(complaints);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  createComplaint,
  getComplaints
};