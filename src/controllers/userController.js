import FeatureFlag from "../models/FeatureFlag.js";

export const checkFeatureFlag = async (req, res) => {
    try {

        const { featureKey, organizationId } = req.body;

        const featureFlag = await FeatureFlag.findOne({
            featureKey,
            organizationId
        });

        if (!featureFlag) {
            return res.status(404).json({
                message: "Feature not found"
            });
        }

        return res.status(200).json({
            featureKey,
            enabled: featureFlag.enabled
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};