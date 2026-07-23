import mongoose from 'mongoose'

const architectureServiceSchema = new mongoose.Schema(
  {
    serviceType: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    unit: {
      type: String,
      required: true,
      trim: true,
    },
    region: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false },
)

const architectureSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    cloudProvider: {
      type: String,
      enum: ['aws', 'azure', 'gcp', 'multi-cloud'],
      required: true,
    },
    services: {
      type: [architectureServiceSchema],
      default: [],
    },
    monthlyUsageHours: {
      type: Number,
      required: true,
      min: 1,
    },
    estimatedCost: {
      type: Number,
      required: true,
      min: 0,
    },
    comparison: {
      aws: { type: Number, default: 0 },
      azure: { type: Number, default: 0 },
      gcp: { type: Number, default: 0 },
    },
    optimizationSummary: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
)

const Architecture = mongoose.model('Architecture', architectureSchema)

export { Architecture }