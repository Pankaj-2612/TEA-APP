import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  to_user: {
    type: String,
    required: true
  },

  message: {
    type: String,
    default: ""
  },

  payment_id: {
    type: String,
  },

  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending"
  }

}, { timestamps: true });

const Payment =
  mongoose.models.Payment ||
  mongoose.model("Payment", paymentSchema);

export default Payment;