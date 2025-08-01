import {
  user,
  type,
  distribusi,
  payment,
  penggalangan,
  pay,
} from "../modul/model.js";
import { compare, genSalt, hash } from "bcrypt";
import jwt from "jsonwebtoken";
import { GoogleGenerativeAI } from "@google/generative-ai";

function iduser() {
  let feld = Math.random().toString().slice(2, 11);
  let iduser = "43A" + feld;
  return iduser;
}

function valadation(data) {
  let serch = data.slice(0, 3);
  console.log(serch);
  return serch;
}

function isNumber(n) {
  return !isNaN(parseFloat(n)) && !isNaN(n - 0);
}

export const getdata = async (req, res) => {
  const data = await user.findAll();
  res.status(200).json(data);
};

export const login = async (req, res) => {
  const { data, password } = req.body;
  // console.log(isNumber(data));
  if (isNumber(data)) {
    const id = await user.findOne({
      where: {
        NO_HP: data,
      },
    });
    if (!id) {
      res.status(400).json({ msg: "no telepon tidak di temukan" });
    } else if (valadation(id.id_user) == "43A") {
      const check = await compare(password, id.password);
      console.log(check);
      if (!check) return res.status(400).json({ msg: "password salah" });
      const nama = id.nama_user;
      const notelp = id.NO_HP;
      const email = id.email;
      const id_user = id.id_user;

      try {
        const cookie = await jwt.sign(
          { nama, email, id_user, notelp },
          process.env.TOKEN,
          {
            expiresIn: "1d",
          },
        );
        res.cookie("token", cookie, {
          maxAge: 24 * 60 * 60 * 1000,
          httpOnly: true,
        });

        await user.update(
          { Token: cookie },
          {
            where: {
              id_user,
            },
          },
        );
        res.status(200).json({ msg: "user" });
      } catch (error) {
        console.log(error);
        res.status(200).json({ msg: "login gagal" });
      }
    } else {
      res.status(200).json({ msg: "admin" });
    }
  } else {
    const id = await user.findOne({
      where: {
        email: data,
      },
    });
    if (!id) {
      res.status(400).json({ msg: "no telepon tidak di temukan" });
    } else if (valadation(id.id_user) == "43A") {
      const check = await compare(password, id.password);
      console.log(check);
      if (!check) return res.status(400).json({ msg: "password salah" });
      const nama = id.nama_user;
      const notelp = id.NO_HP;
      const email = id.email;
      const id_user = id.id_user;

      try {
        const cookie = await jwt.sign(
          { nama, email, id_user, notelp },
          process.env.TOKEN,
          {
            expiresIn: "1d",
          },
        );
        res.cookie("token", cookie, {
          maxAge: 24 * 60 * 60 * 1000,
          httpOnly: true,
        });

        await user.update(
          { Token: cookie },
          {
            where: {
              id_user,
            },
          },
        );
        res.status(200).json({ msg: "user" });
      } catch (error) {
        console.log(error);
        res.status(200).json({ msg: "login gagal" });
      }
    } else {
      res.status(200).json({ msg: "admin" });
    }
  }
};

export const register = async (req, res) => {
  const { nama, email, notelp, password, password2, provinsi } = req.body;
  if (!nama || !email || !provinsi || !notelp || !password || !password2) {
    res.status(400).json({ msg: "data ada yang kosong" });
  } else {
    if (password.length > 10 && password2.length > 10) {
      res.status(403).json({ msg: "data password oversize" });
    } else {
      if (password != password2) {
        res.status(406).json({ msg: "data password tidak sama" });
      } else {
        const salt = await genSalt();
        const id = process.env.iduser;
        const id_user = iduser(id);

        const pass = await hash(password, salt);
        await user.create({
          id_user,
          nama_user: nama,
          email,
          provinsi,
          NO_HP: notelp,
          password: pass,
        });
        res.status(200).json({ msg: "berhasil" });
      }
    }
  }
};

export const getzakat = async (req, res) => {
  const zakat = await type.findAll();
  res.status(200).json(zakat);
};

export const getyayasan = async (res, req) => {
  const yayasan = await distribusi.findAll();
  res.status(200).json(yayasan);
};

export const getgalang = async (req, res) => {
  const tujuan = await penggalangan.findAll();
  res.status(200).json(tujuan);
};

export const payzakat = async (req, res) => {
  const token = req.cookie;
  if (!token) {
  }
  const { id_distribution, id_type, amount } = req.body;
  if (!id_user || !id_distribution || !id_type || !amount) {
    res.status(400).json({ msg: "data ada kosong" });
  } else {
    try {
      await payment.create({
        id_user,
        id_type,
        id_distribution,
        amount,
        status_pembayaran: "proses",
      });

      res.status(200).json({ msg: "pembayaran berhasil" });
    } catch (error) {
      res.status(400).json({ msg: "pembayaran gagal" });
    }
  }
};

export const paypengggalang = async (req, res) => {
  const { id_user, id_penggalangan, dana } = req.body;
  try {
    await pay.create({
      id_user,
      id_penggalangan,
      dana,
      status_pembayaran: "proses",
    });
    res.status(200).json({ msg: "pembayaran berhasil" });
  } catch (error) {
    res.status(400).json({ msg: "pembayaran gagal" });
  }
};

export const chatai = async (req, res) => {
  const { hist, question } = req.body;
  const genAI = new GoogleGenerativeAI(
    "AIzaSyA8_wrNQdjH0FAoTwipIp9x-yAlji_VUdQ",
  );
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const history = hist
    .map((chat) => ({
      role: (chat.isUser && "user") || "model",
      parts: [{ text: chat.text }],
    }));
  console.log([
    {
      role: "user",
      parts: [{ text: "Pelajari semua tentang zakat" }]
    },
    ...history
  ]);
  const chat = model.startChat({ history });
  const result = await chat.sendMessage(question);
  res.status(200).json(result.response.text());
};
