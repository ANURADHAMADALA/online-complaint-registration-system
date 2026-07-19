const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaints
} = require("../controllers/complaintController");

// Create Complaint
router.post("/create", createComplaint);

// Get All Complaints
router.get("/all", getComplaints);

module.exports = router;