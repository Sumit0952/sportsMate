const mongoose = require('mongoose');

const PerformedExerciseSchema = new mongoose.Schema({
  exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercise', required: true },
  setsCompleted: { type: Number, default: 0 },
  repsPerSet: [{ type: Number }],
  weightUsed: [{ type: Number }],
}, { _id: false });

const WorkoutSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  routineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Routine' },
  date: { type: Date, default: Date.now },
  exercises: [PerformedExerciseSchema],
  duration: { type: Number }, // minutes
}, { timestamps: true });

WorkoutSessionSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('WorkoutSession', WorkoutSessionSchema);
