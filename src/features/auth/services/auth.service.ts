import { ApiError } from "@/utils/apiError.class";
import { InsertUser } from "../types/auth.type";
import { IAuthRepository, authRepository } from "./auth.repository";
import {
  checkPassword,
  generateSixDigitToken,
  hashPassword,
  tokenExpires,
} from "@/lib";
import { AuthEmailService } from "@/email/services";
import { generateJWT } from "@/lib/jwt";

class AuthService {
  constructor(private authRepository: IAuthRepository) {}

  async singUp(data: InsertUser) {
    const { name, email } = data;
    const user = await this.authRepository.findByEmail(email);

    if (user) throw ApiError.conflict(`Usuario con email: ${email} ya esta registrado.`);

    const CURRENT_TOKEN = generateSixDigitToken();

    await AuthEmailService.sendVerificationEmail({
      name,
      email,
      token: CURRENT_TOKEN,
    });

    return await this.authRepository.create({
      ...data,
      token_expires_at: tokenExpires(),
      token: CURRENT_TOKEN,
      password: await hashPassword(data.password),
    });
  }

  async sigIn(credentials: InsertUser) {
    const { email, password } = credentials;

    //Verify if user has been registered
    const user = await this.authRepository.findByEmail(email);
    if (!user) throw ApiError.unauthorized("Correo o contraseña incorrecta");

    //Verify User Confirmed
    if (!user.confirmed) {
      const CURRENT_TOKEN = generateSixDigitToken();

      await this.authRepository.updateById(user.id, {
        ...user,
        token_expires_at: tokenExpires(),
        token: CURRENT_TOKEN,
      });

      await AuthEmailService.sendVerificationEmail({
        name: user.name,
        email: user.email,
        token: CURRENT_TOKEN,
      });

      throw ApiError.conflict("Correo no confirmado, reviza tu correo para confirmar tu cuenta.");
    }

    //Verify password
    const validPassword = await checkPassword(password, user.password);
    if (!validPassword)
      throw ApiError.unauthorized("Correo o contraseña incorrecta");

    return {
      name: user.name,
      token: generateJWT(user.id)
    };
  }

  async confirmAccount(token: string) {
    const userToken = await this.authRepository.findToken(token);
    if (!userToken) throw ApiError.notFound("Token no válido.");

    //Validate if token hasn't expired
    if (userToken.token_expires_at < new Date()) throw ApiError.unauthorized("Token expirado.");

    userToken.confirmed = true;
    userToken.token = null;
    userToken.token_expires_at = null;

    await userToken.save();
  }

  async getUserById(id: number) {
    const user = await this.authRepository.findById(id);
    if (!user) throw ApiError.notFound("Usuario no encontrado.");
    return user;
  }

  async getUserByEmail(email: string) {
    const userExists = await this.authRepository.findByEmail(email);
    if (!userExists) throw ApiError.notFound("Usuario no encontrado.");
    return userExists;
  }
}

export const authService = new AuthService(authRepository);
