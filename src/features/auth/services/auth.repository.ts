import { User } from "@/db/schemas";
import { InsertUser } from "../types";

export interface IAuthRepository {
  create(data: InsertUser): Promise<User["id" | "name" | "email"]>;
  findById(id: number): Promise<User["id" | "name" | "email"] | null>;
  findByEmail(email: InsertUser["email"],): Promise<User["id" | "name" | "email"] | null>;
  findToken(token: string): Promise<User["id" | "name" | "email"]>;
}

export class AuthRepository implements IAuthRepository {
  async create(data: InsertUser) {
    const { id, name, email } = await User.create(data);
    return {
      id,
      name,
      email,
    };
  }

  async findById(id: number) {
    return await User.findByPk(id, {
      attributes: ["id", "name", "email"],
    });
  }

  async findByEmail(email: string) {
    return await User.findOne({
      where: { email },
      attributes: ["id", "name", "email"],
    });
  }

  async findToken(token: string) {
    return await User.findOne({
      where: { token },
      attributes: ["id", "name", "email"],
    });
  }
}

export const authRepository: IAuthRepository = new AuthRepository();
