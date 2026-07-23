import mongoose from 'mongoose'

const optimizationReportSchema = new mongoose.Schema(
  {
    architectureId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Architecture',
      required: true,
      index: true,
    },
    suggestions: {
      type: [String],
      default: [],
    },
    savingsEstimate: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
)

const OptimizationReport = mongoose.model('OptimizationReport', optimizationReportSchema)

export { OptimizationReport }