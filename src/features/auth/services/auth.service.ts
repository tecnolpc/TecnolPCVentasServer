import { ApiError } from "@/utils/apiError.class";
import { InsertUser } from "../types/auth.type";
import { IAuthRepository, authRepository } from "./auth.repository";
import { generateSixDigitToken, hashPassword, tokenExpires } from "@/lib";
import { AuthEmailService } from "@/email/services";

class AuthService {
  constructor(private authRepository: IAuthRepository) {}

  async createUser(data: InsertUser) {
    const { name, email } = data;
    const user = await this.authRepository.findByEmail(email);

    if (user)throw ApiError.conflict(`Usuario con email: ${email} ya esta registrado.`);

    const currentToken = generateSixDigitToken();

    await AuthEmailService.sendVerificationEmail({
      name,
      email,
      url: '/auth/confirm-account',
      token: currentToken
    });

    return await this.authRepository.create({
      ...data,
      token_expires_at: tokenExpires(),
      token: currentToken,
      password: await hashPassword(data.password),
    });
  }

  async confirmAccount(token: string) {

    const userToken = await this.authRepository.findToken(token);
    if(!userToken) throw ApiError.notFound("Token no válido.");
    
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
