import User from "../models/User.js";
import FeatureFlag from "../models/FeatureFlag.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const checkFeatureFlag = async (req, res) => {
  try {
    const { featureKey, organizationId } = req.body;

    const featureFlag = await FeatureFlag.findOne({
      featureKey,
      organizationId,
    });

    if (!featureFlag) {
      return res.status(404).json({
        message: "Feature not found",
      });
    }

    return res.status(200).json({
      featureKey,
      enabled: featureFlag.enabled,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const getUserFeatureFlags = async (req, res) => {

    try {

        const featureFlags = await FeatureFlag.find({

            organizationId: req.user.organizationId,

            enabled: true

        });

        return res.status(200).json({

            featureFlags

        });

    }

    catch(error){

        return res.status(500).json({

            message:"Server Error",

            error:error.message

        });

    }

};
export const userLogin = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email,
            role: "USER"
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
                organizationId: user.organizationId
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });

    }
};