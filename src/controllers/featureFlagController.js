import FeatureFlag from "../models/FeatureFlag.js";

export const createFeatureFlag = async (req, res) => {
    try {
        const { featureKey } = req.body;

        const existingFlag = await FeatureFlag.findOne({
            featureKey,
            organizationId: req.user.organizationId
        });

        if (existingFlag) {
            return res.status(400).json({
                message: "Feature flag already exists"
            });
        }

        const featureFlag = await FeatureFlag.create({
            featureKey,
            organizationId: req.user.organizationId
        });

        return res.status(201).json({
            message: "Feature flag created successfully",
            featureFlag
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

export const toggleFeatureFlag = async (req, res) => {
    try {
        const { id } = req.params;

        const featureFlag = await FeatureFlag.findById(id);

        if (!featureFlag) {
            return res.status(404).json({
                message: "Feature flag not found"
            });
        }

        featureFlag.enabled = !featureFlag.enabled;

        await featureFlag.save();

        return res.status(200).json({
            message: "Feature flag updated",
            featureFlag
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

export const getFeatureFlags = async (req, res) => {
    try {

        const featureFlags = await FeatureFlag.find({
            organizationId: req.user.organizationId
        });

        return res.status(200).json({
            count: featureFlags.length,
            featureFlags
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};