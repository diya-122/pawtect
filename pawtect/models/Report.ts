import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    required: true,
    unique: true,
  },
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
    address: String,
  },
  images: [{
    url: String,
    exifData: Object,
  }],
  video: {
    url: String,
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'resolved', 'rejected'],
    default: 'pending',
  },
  severity: {
    type: Number,
    min: 1,
    max: 5,
  },
  aiSentiment: {
    score: Number,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
    },
  },
  assignedShelter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shelter',
  },
  timeline: [{
    status: String,
    description: String,
    timestamp: Date,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  }],
  resolvedAnimal: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Animal',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: Date,
});

reportSchema.index({ location: '2dsphere' });

const Report = mongoose.models.Report || mongoose.model('Report', reportSchema);

export default Report;