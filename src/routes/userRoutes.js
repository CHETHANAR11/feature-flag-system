import express from "express";
import { checkFeatureFlag } from "../controllers/userController.js";

const router = express.Router();

router.post(
    "/check-feature",
    checkFeatureFlag
);

export default router;