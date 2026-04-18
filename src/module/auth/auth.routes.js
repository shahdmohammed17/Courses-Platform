import { Router } from "express";
import { login, register } from "./auth.controller.js";
import { validate } from "../../common/utils/validation.js";
import { loginSchema, registerSchema } from "./auth.validation.js";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;