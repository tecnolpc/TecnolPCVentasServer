import { validateRequest } from "@/middleware";
import { Router } from "express";
import { validateUserInput } from "../middleware/validateUserInput";
import { AuthController } from "../controllers/auth.controller";
import { param } from "express-validator";

export const authRouter = Router();

const validToken = param("token").notEmpty().withMessage("El token es requerido.");

authRouter.post("/sign-up",
    validateUserInput,
    validateRequest,
    AuthController.createUser
);

authRouter.get("/confirm-account/:token",
    validToken,
    validateRequest,
    AuthController.confirmAccount
);