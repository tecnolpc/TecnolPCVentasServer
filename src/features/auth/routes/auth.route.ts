import { validateRequest } from "@/middleware";
import { Router } from "express";
import { validateUserInput } from "../middleware/validateUserInput";
import { AuthController } from "../controllers/auth.controller";
import { body } from "express-validator";

export const authRouter = Router();

const validToken = body("token").notEmpty().withMessage("El token es requerido.");

authRouter.post("/sign-up",
    validateUserInput,
    validateRequest,
    AuthController.createUser
);

authRouter.post("/confirm-account",
    validToken,
    validateRequest,
    AuthController.confirmAccount
);