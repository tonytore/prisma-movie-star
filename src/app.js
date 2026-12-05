import express from "express";
import bodyParser from "body-parser";
import { movieRouter } from "./movie/router.js";

const app = express();

app.use(bodyParser.json());
app.use("/api/movies", movieRouter);

export default app;
