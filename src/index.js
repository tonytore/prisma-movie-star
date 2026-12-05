import http from "http";
import { connectToDB } from "./config/db.js";

import { logger } from "./utils/logger/logger.js";
import app from "./app.js";
import appConfig from "./config/app_configs.js";

const httpServer = http.createServer(app);

const initializeApp = async () => {
  try {
    httpServer.listen(appConfig.PORT, () => {
      logger.info(
        `[server]: server is running at http://localhost:${appConfig.PORT}`,
      );
    });
    await connectToDB();
    logger.info("Socket server initialized!");
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
};

initializeApp();
