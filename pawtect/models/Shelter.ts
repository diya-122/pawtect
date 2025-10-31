import mongoose from 'mongoose';

const shelterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  verified: {
    type: Boolean,
    default: false,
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
  contactNumber: {
    type: String,
    required: true,
  },
  licenseNumber: {
    type: String,
    required: true,
    unique: true,
  },
  documents: [{
    type: String,
    url: String,
    verificationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
    },
  }],
  staff: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  animals: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Animal',
  }],
  metrics: {
    totalRescues: {
      type: Number,
      default: 0,
    },
    activeAnimals: {
      type: Number,
      default: 0,
    },
    adoptions: {
      type: Number,
      default: 0,
    },
  },
  operatingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

shelterSchema.index({ location: '2dsphere' });

const Shelter = mongoose.models.Shelter || mongoose.model('Shelter', shelterSchema);

export default Shelter;