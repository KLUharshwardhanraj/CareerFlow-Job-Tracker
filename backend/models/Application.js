const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Applied', 'OA', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    workMode: {
      type: String,
      enum: ['Remote', 'Hybrid', 'On-site'],
      default: 'On-site',
    },
    location: { type: String, trim: true },
    jobUrl: String,
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, maxlength: 500 },
    studentName: { type: String, trim: true },
    studentEmail: { type: String, lowercase: true, trim: true },
    emailSent: { type: Boolean, default: false },
    lastEmailSentAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
