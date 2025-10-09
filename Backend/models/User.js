const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  age: { type: Number },
  height: { type: Number },
  weight: { type: Number },
  goal: { type: String },
  fitnessLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
  customRoutines: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Routine' }],
  workoutHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'WorkoutSession' }],
}, { timestamps: true });

// friendly JSON output: convert _id to id and remove __v
UserSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    // do not expose password
    delete ret.password;
    return ret;
  }
});

module.exports = mongoose.model('User', UserSchema);
