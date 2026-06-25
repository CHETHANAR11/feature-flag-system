import express from "express";
import {
    createFeatureFlag,
    toggleFeatureFlag,
    getFeatureFlags
} from "../controllers/featureFlagController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("ADMIN"),
    createFeatureFlag
);

router.patch(
    "/:id",
    protect,
    authorize("ADMIN"),
    toggleFeatureFlag
);

router.get(
    "/",
    protect,
    authorize("ADMIN"),
    getFeatureFlags
);

export default router;