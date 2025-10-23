// backend/src/routes/aaRoutes.js
import express from "express";
import AAModel from "../models/aaModel.js"; // make sure this model exists

const router = express.Router();

// Create document
router.post("/", async (req, res) => {
  try {
    const doc = await AAModel.create(req.body);
    res.status(201).json({ message: "Document created successfully", data: doc });
  } catch (err) {
    res.status(500).json({ message: "Error creating document", error: err.message });
  }
});

// Get all documents
router.get("/", async (req, res) => {
  try {
    const docs = await AAModel.find();
    res.status(200).json(docs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching documents", error: err.message });
  }
});

export default router;
