import type { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

export const validateUserInput = async (req: Request, res: Response, next: NextFunction): Promise<void> => {

    await body("name")
        .trim()
        .notEmpty()
        .withMessage("El nombre es requerido.")
        .isLength({ max: 100 })
        .withMessage("El nombre no puede exceder los 100 caracteres.").run(req);

    await body('email')
        .notEmpty()
        .withMessage("El correo es requerido.")
        .isEmail()
        .withMessage('El correo no es valido.').run(req),

    await body("password")
        .trim()
        .notEmpty()
        .withMessage("La contraseña es requerida.").run(req);

    await body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) throw new Error('Las contraseñas no son iguales.');
            return true;
        }).run(req),

    next();
}