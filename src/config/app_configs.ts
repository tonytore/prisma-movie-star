import env from "dotenv";

env.config();


const appConfig = {
  APP_NAME: process.env.APP_NAME,
  NODE_ENV: process.env.NODE_ENV as "development" | "production",
  DATABASE_URL: process.env.DATABASE_URL,
  LOKI_URL: process.env.LOKI_URL,
  PORT: process.env.PORT || 5000,
};

export default appConfig;
