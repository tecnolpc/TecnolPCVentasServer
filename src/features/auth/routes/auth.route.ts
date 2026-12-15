import { limiter, validateRequest } from "@/middleware";
import { body } from "express-validator";
import { Router } from "express";
import { validateUserInput } from "../middleware/validateUserInput";
import { AuthController } from "../controllers/auth.controller";

export const authRouter = Router();

const validToken = body("token").notEmpty().withMessage("El token es requerido.");

authRouter.post("/sign-up",
    limiter(5),
    validateUserInput,
    validateRequest,
    AuthController.createUser
);

authRouter.post("/confirm-account",
    limiter(3),
    validToken,
    validateRequest,
    AuthController.confirmAccount
);