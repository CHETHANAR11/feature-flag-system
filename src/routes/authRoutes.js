import express from "express";
import { adminLogin, adminSignup, createUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
const router = express.Router();

router.post("/signup", adminSignup);
router.post("/login", adminLogin);
router.post(
    "/create-user",
    protect,
    authorize("ADMIN"),
    createUser
);
export default router;
