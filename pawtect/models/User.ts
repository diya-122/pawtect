import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  name: String,
  role: {
    type: String,
    enum: ['citizen', 'volunteer', 'shelter', 'admin'],
    required: true,
  },
  firebaseUid: {
    type: String,
    unique: true,
  },
  reports: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Report',
  }],
  shelter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shelter',
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
    },
    coordinates: [Number],
  },
  contactNumber: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  notificationPreferences: {
    email: {
      type: Boolean,
      default: true,
    },
    sms: {
      type: Boolean,
      default: false,
    },
    push: {
      type: Boolean,
      default: true,
    },
  },
  deviceTokens: [String],
});

userSchema.index({ location: '2dsphere' });

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;