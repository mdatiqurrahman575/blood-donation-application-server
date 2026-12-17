import mongoose from 'mongoose';

const donationRequestSchema = new mongoose.Schema(
  {
    requesterName: {
      type: String,
      required: [true, 'Requester name is required'],
    },
    requesterEmail: {
      type: String,
      required: [true, 'Requester email is required'],
    },
    recipientName: {
      type: String,
      required: [true, 'Recipient name is required'],
      trim: true,
    },
    recipientDistrict: {
      type: String,
      required: [true, 'Recipient district is required'],
    },
    recipientUpazila: {
      type: String,
      required: [true, 'Recipient upazila is required'],
    },
    hospitalName: {
      type: String,
      required: [true, 'Hospital name is required'],
      trim: true,
    },
    fullAddress: {
      type: String,
      required: [true, 'Full address is required'],
      trim: true,
    },
    bloodGroup: {
      type: String,
      required: [true, 'Blood group is required'],
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    },
    donationDate: {
      type: String,
      required: [true, 'Donation date is required'],
    },
    donationTime: {
      type: String,
      required: [true, 'Donation time is required'],
    },
    requestMessage: {
      type: String,
      required: [true, 'Request message is required'],
      trim: true,
    },
    donationStatus: {
      type: String,
      enum: ['pending', 'inprogress', 'done', 'canceled'],
      default: 'pending',
    },
    donorName: {
      type: String,
      default: null,
    },
    donorEmail: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const DonationRequest = mongoose.model('DonationRequest', donationRequestSchema);
