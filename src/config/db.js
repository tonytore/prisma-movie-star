import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { logger } from "../utils/logger/logger.js";
import { PrismaClient } from "../generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

export const db = new PrismaClient({ adapter });

export async function connectToDB() {
  try {
    await db.$connect();
    logger.info("[database]: connected!");
  } catch (err) {
    logger.info("[database]: connection error: ", err);
    await db.$disconnect();
  }
}
