import { Router } from "express";
import {
  banUser,
  deleteUser,
  getAllUsers,
  getUserById,
  unbanUser,
} from "./user.controller.js";
import { authenticate, authorize } from "../../common/middleware/auth.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.patch("/:id/ban", banUser);
router.patch("/:id/unban", unbanUser);
router.delete("/:id", deleteUser);

export default router;