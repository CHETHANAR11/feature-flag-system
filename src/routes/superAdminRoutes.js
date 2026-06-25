import express from "express";

import { superAdminLogin,createOrganization,getOrganization } from "../controllers/superAdminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router= express.Router();

router.post("/login",superAdminLogin);
// router.post("/organizations",createOrganization);
// router.get("/organizations",getOrganization);
router.post(
    "/organizations",
    protect,
    authorize("SUPER_ADMIN"),
    createOrganization
);
router.get(
    "/organizations",
    protect,
    authorize("SUPER_ADMIN"),
    getOrganization
);

export default router;