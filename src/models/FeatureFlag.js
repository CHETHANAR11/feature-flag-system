import mongoose from "mongoose";

const featureFlagSchema = new mongoose.Schema(
  {
    featureKey: {
      type: String,
      required: true,
      unique:true
    },
    enabled: {
      type: Boolean,
      default: false,
    },
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const FeatureFlag = mongoose.model("FeatureFlag", featureFlagSchema);

export default FeatureFlag;
