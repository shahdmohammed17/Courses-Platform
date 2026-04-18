import { Router } from "express";
import { getAdminStats } from "./admin.controller.js";
import { authenticate, authorize } from "../../common/middleware/auth.js";

const router = Router();

router.get(
  "/stats",
  authenticate,
  authorize("admin"),
  getAdminStats
);

export default router;