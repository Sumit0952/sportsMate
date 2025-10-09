const mongoose = require('mongoose');

const ExerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bodyPart: { type: String, required: true },
  equipment: [{ type: String }],
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
  videoUrl: { type: String },
  instructions: { type: String },
  tips: { type: String },
}, { timestamps: true });

ExerciseSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Exercise', ExerciseSchema);
