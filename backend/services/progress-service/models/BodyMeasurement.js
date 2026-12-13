const mongoose = require('mongoose');

const { Schema } = mongoose;

// Separate from GrowthLog: children's logs, reports and learning projections must not read measurements.
const bodyMeasurementSchema = new Schema({
  _id: String,
  familyId: { type: Schema.Types.ObjectId, required: true },
  childId: { type: Schema.Types.ObjectId, required: true },
  date: { type: String, required: true },
  heightCm: { type: Number, default: null },
  weightKg: { type: Number, default: null },
  revision: { type: Schema.Types.ObjectId, required: true },
  createdBy: { type: Schema.Types.ObjectId, required: true },
  updatedBy: { type: Schema.Types.ObjectId, required: true }
}, { timestamps: true });

bodyMeasurementSchema.index({ familyId: 1, childId: 1, date: -1 });

module.exports = mongoose.models.BodyMeasurement || mongoose.model('BodyMeasurement', bodyMeasurementSchema);
