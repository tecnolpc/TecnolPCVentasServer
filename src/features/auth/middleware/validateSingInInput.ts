import type { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

export const validateSingInput = async (req: Request, res: Response, next: NextFunction): Promise<void> => {

    await body('email')
        .notEmpty()
        .withMessage("El correo es requerido.")
        .isEmail()
        .withMessage('El correo no es valido.').run(req),

    await body("password")
        .trim()
        .notEmpty()
        .withMessage("La contraseña es requerida.").run(req);

    next();
}