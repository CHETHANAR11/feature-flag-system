// import express from "express";
// import {
//     checkFeatureFlag,
//     getUserFeatureFlags
// } from "../controllers/userController.js";

// import { protect } from "../middleware/authMiddleware.js";
// import { authorize } from "../middleware/roleMiddleware.js";

// const router = express.Router();

// router.post(
//     "/check-feature",
//     checkFeatureFlag
// );

// router.get(
//     "/feature-flags",
//     protect,
//     authorize("USER"),
//     getUserFeatureFlags
// );

// export default router;

import express from "express";

import {
    userLogin,
    getUserFeatureFlags
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
    "/login",
    userLogin
);

router.get(
    "/feature-flags",
    protect,
    authorize("USER"),
    getUserFeatureFlags
);

export default router;