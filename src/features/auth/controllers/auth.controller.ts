import type { Request, Response } from "express";
import { authService } from "../services";
import { sendCreated, sendSuccess } from "@/utils/apiResponse";

export class AuthController {
  static singUp = async (req: Request, res: Response) => {
    const newUser = await authService.singUp(req.body);
    return sendCreated(res, newUser, "Hemos enviado un codigo de verificacion a tu correo!");
  };

  static singIn = async (req: Request, res: Response) => {
    const { token, name } = await authService.sigIn(req.body);

    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 24 * 60 * 60 * 1000, // a day
    });

    return sendSuccess(res, {}, `Bienvenid@ de nuevo ${name} !`);
  };

  static confirmAccount = async (req: Request, res: Response) => {
    const { token } = req.body;
    await authService.confirmAccount(token);
    return sendSuccess(res, {}, "Cuenta confirmada correctamente!");
  };
}
