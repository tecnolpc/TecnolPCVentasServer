import { User } from "@/db/schemas";
import { InsertUser } from "../types";

export interface IAuthRepository {
  create(data: InsertUser): Promise<User>;
  findById(id: number): Promise<User | null>;
  findByEmail(email: InsertUser["email"]): Promise<User | null>;
  findToken(token: string): Promise<User>;
}

export class AuthRepository implements IAuthRepository {
  async create(data: InsertUser) {
    return await User.create(data);
  }

  async findById(id: number) {
    return await User.findByPk(id);
  }

  async findByEmail(email: string) {
    return await User.findOne({ where: { email } });
  }

  async findToken(token: string) {
    return await User.findOne({ where: { token } });
  }
}

export const authRepository: IAuthRepository = new AuthRepository();
