import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import { dbConnection } from "./database/dbConnection.js";
import messageRouter from "./router/messageRouter.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import userRouter from "./router/userRouter.js";
import appointmentRouter from "./router/appointmentRouter.js";
import fs from "fs";
import { config } from "dotenv";
config({ path: "./config/.env" });
const app = express();

app.use(
  cors({
    origin: [process.env.FRONTEND_URL_USER, process.env.FRONTEND_URL_ADMIN, process.env.SECRET_KEY],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

app.use("/", messageRouter);
app.use("/", userRouter);
app.use("/", appointmentRouter);

dbConnection();
app.use(errorMiddleware);

export default app;
