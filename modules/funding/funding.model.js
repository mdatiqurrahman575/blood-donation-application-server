import mongoose from 'mongoose';

const fundingSchema = new mongoose.Schema(
  {
    donorName: {
      type: String,
      required: [true, 'Donor name is required'],
    },
    donorEmail: {
      type: String,
      required: [true, 'Donor email is required'],
    },
    amount: {
      type: Number,
      required: [true, 'Funding amount is required'],
      min: [10, 'Minimum funding amount is 10 BDT'],
    },
    transactionId: {
      type: String,
      required: [true, 'Transaction ID is required'],
      unique: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'canceled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

export const Funding = mongoose.model('Funding', fundingSchema);
