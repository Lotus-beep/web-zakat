import express from "express";
import {
  getdata,
  register,
  login,
  getgalang,
  getyayasan,
  getzakat,
  payzakat,
  paypengggalang,
  chatai,
} from "../Controler/Controler.js";

const Router = express.Router();

// mengambil data
Router.get("/getdata", getdata);
Router.get("/getzakat", getzakat);
Router.get("/getyayasan", getyayasan);
Router.get("/getgalang", getgalang);

// mengirim data
Router.post("/register", register);
Router.post("/login", login);
Router.post("/payzakat", payzakat);
Router.post("/paygalang", paypengggalang);
Router.post("/chatai", chatai);

export default Router;
