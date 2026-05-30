const Lead = require("../models/Lead");
const { sendLeadEmail } = require("../utils/emailService");

const createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);

    sendLeadEmail(lead).catch((error) => {
      console.error("Lead email alert failed:", error.message);
    });

    return res.status(201).json({ message: "Lead created successfully", lead });
  } catch (error) {
    return res.status(400).json({ message: "Unable to create lead", error: error.message });
  }
};

const getLeads = async (req, res) => {
  try {
    const { search, status, service } = req.query;
    const query = {};

    if (status) query.status = status;
    if (service) query.service = service;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }

    const leads = await Lead.find(query).sort({ createdAt: -1 });
    return res.json(leads);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch leads", error: error.message });
  }
};

const updateLeadStatus = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    return res.json({ message: "Lead status updated", lead });
  } catch (error) {
    return res.status(400).json({ message: "Unable to update lead", error: error.message });
  }
};

const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    return res.json({ message: "Lead deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete lead", error: error.message });
  }
};

module.exports = { createLead, getLeads, updateLeadStatus, deleteLead };
