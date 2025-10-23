import mongoose from "mongoose";

const aaSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
}, { timestamps: true });

const AA = mongoose.model("AA", aaSchema);
export default AA;
