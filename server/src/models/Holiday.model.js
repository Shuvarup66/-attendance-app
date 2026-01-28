import mongoose from "mongoose";

const holidaySchema = new mongoose.Schema({
  locationId: { type: mongoose.Schema.Types.ObjectId, ref: "Location", required: true },
  locationName:{type: String},
  year: { type: Number, required: true },
  holidays: [
    {
      date: String,
      name: String,
      isOptional: { type: Boolean, default: false },
    },
  ],
  pdfFile: { type: String }, // path to uploaded PDF
}, { timestamps: true });

const Holiday = mongoose.model("Holiday", holidaySchema);
export default Holiday;