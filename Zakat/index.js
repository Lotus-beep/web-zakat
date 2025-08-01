import express from "express";
import Router from "./Router/route.js";
import db from "./configdatabase.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();
const app = express();

(async () => {
  try {
    await db.sync();
    console.log("berhasil");
  } catch (error) {
    console.error("Failed to sync database or insert data:", error);
  }
})();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    allowedHeaders: [
      "Accept",
      "Access-Control-Allow-Origin",
      "Authorization",
      "Contact",
      "Content-Type",
      "Origin",
      "Pragma",
      "X-Requested-With",
    ],
    origin: "http://localhost:3000/",
    credentials: true,
  }),
);
app.use(Router);

app.listen(5000, () => {
  console.log("berjalan");
});
