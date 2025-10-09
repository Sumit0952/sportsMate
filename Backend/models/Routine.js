const mongoose = require('mongoose');

const DaysSchema = new mongoose.Schema({}, { strict: false });

const RoutineSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  // store days as an object where keys are weekdays and values are arrays of Exercise ObjectIds
  days: { type: Map, of: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Exercise' }], default: {} },
}, { timestamps: true });

RoutineSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Routine', RoutineSchema);
