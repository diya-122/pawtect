import mongoose from 'mongoose';

const animalSchema = new mongoose.Schema({
  publicId: {
    type: String,
    required: true,
    unique: true,
  },
  name: String,
  status: {
    type: String,
    enum: ['Rescued', 'In Treatment', 'Available', 'Adopted', 'Euthanized'],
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
  },
  images: [{
    url: String,
    watermarked: Boolean,
    exifData: Object,
  }],
  timeline: [{
    status: String,
    description: String,
    timestamp: Date,
    location: {
      type: {
        type: String,
        enum: ['Point'],
      },
      coordinates: [Number],
    },
    images: [String],
    blockchainHash: String,
  }],
  shelter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shelter',
    required: true,
  },
  medicalRecords: [{
    diagnosis: String,
    treatment: String,
    date: Date,
    veterinarian: String,
    documents: [String],
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: Date,
});

animalSchema.index({ location: '2dsphere' });

const Animal = mongoose.models.Animal || mongoose.model('Animal', animalSchema);

export default Animal;