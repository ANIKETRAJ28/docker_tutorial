import express, { Request, Response } from "express";
import dotenv from "dotenv";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

dotenv.config();

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", async (_req: Request, res: Response): Promise<void> => {
  const data = await prisma.user.findMany();
  res.send({ data: data });
});

app.post("/", async (_req: Request, res: Response): Promise<void> => {
  await prisma.user.create({
    data: {
      username: (Math.random() * 100).toString(),
      password: (Math.random() * 100).toString(),
    },
  });
  res.send({ msg: "added random user" });
});

app.listen(3000);
