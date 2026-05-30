const express = require("express");
const { createLead, getLeads, updateLeadStatus, deleteLead } = require("../controllers/leadController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createLead);
router.get("/", authMiddleware, getLeads);
router.patch("/:id/status", authMiddleware, updateLeadStatus);
router.delete("/:id", authMiddleware, deleteLead);

module.exports = router;
