import type { Request, Response } from "express";
import { authService } from "../services";
import { sendCreated, sendSuccess } from "@/utils/apiResponse";

export class AuthController {
    static createUser = async (req: Request, res: Response) => {
        const newUser = await authService.createUser(req.body);
        return sendCreated(res, newUser, "Hemos enviado un codigo de verificacion a tu correo!");
    }

    static confirmAccount = async (req: Request<{ token: string }>, res: Response) => {
        const { token } = req.params;
        await authService.confirmAccount(token);
        return sendSuccess(res,{},"Cuenta confirmada correctamente!");
    } 
} 