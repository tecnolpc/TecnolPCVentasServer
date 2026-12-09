import express, { type Express } from "express";
import morgan from "morgan";
import cors from "cors";
import { connectDB } from "@/db";
import { authRouter } from "@/routes";
import { corsConfig } from "@/lib";
import { errorHandler } from "@/middleware";
import { notFoundHandler } from "@/utils";

connectDB();
export const app: Express = express();

app.use(cors(corsConfig));
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/auth", authRouter);

app.use(notFoundHandler);
app.use(errorHandler);
