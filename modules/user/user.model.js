import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    avatar: {
      type: String,
      required: [true, 'Avatar image URL is required'],
    },
    bloodGroup: {
      type: String,
      required: [true, 'Blood group is required'],
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    },
    district: {
      type: String,
      required: [true, 'District is required'],
    },
    upazila: {
      type: String,
      required: [true, 'Upazila is required'],
    },
    role: {
      type: String,
      enum: ['donor', 'volunteer', 'admin'],
      default: 'donor',
    },
    status: {
      type: String,
      enum: ['active', 'blocked'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model('User', userSchema);
