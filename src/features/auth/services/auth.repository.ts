import { User } from "@/db/schemas";
import { InsertUser } from "../types";

export interface IAuthRepository {
  create(data: InsertUser): Promise<Pick<User, "name" | "email">>;
  findById(id: User["id"]): Promise<User | null>;
  findByEmail(email: User["email"]): Promise<User | null>;
  findToken(token: User["token"]): Promise<User | null>;
  updateById(id: User["id"], data: InsertUser): Promise<void>;
}

export class AuthRepository implements IAuthRepository {
  async create(data: InsertUser) {
    const { name, email } = await User.create(data);
    return {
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
      attributes: ["id", "name", "confirmed", "email", "password"],
    });
  }

  async findToken(token: string) {
    return await User.findOne({
      where: { token },
      attributes: ["id", "name", "email"],
    });
  }

  async updateById(id: User["id"], data: InsertUser) {
    await User.update(data, {
      where: { id }
    });
  }
}

export const authRepository: IAuthRepository = new AuthRepository();
