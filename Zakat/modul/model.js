import db from "../configdatabase.js";
import { Sequelize } from "sequelize";

const { DataTypes } = Sequelize;

export const user = db.define(
  "user",
  {
    id_user: {
      type: DataTypes.STRING(12),
      primaryKey: true,
      allowNull: false,
    },
    nama_user: {
      type: DataTypes.STRING(25),
      allowNull: false,
    },
    Token: {
      type: DataTypes.STRING,
    },
    provinsi: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    NO_HP: {
      type: DataTypes.STRING(13),
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    freezeTableName: true,
  },
);

export const payment = db.define(
  "payment_zakat",
  {
    id_payment: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    id_user: {
      type: DataTypes.STRING(12),
      allowNull: false,
    },
    id_distribution: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    id_type: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status_pembayaran: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
  },
  {
    timestamps: false,
    freezeTableName: true,
  },
);

export const pay = db.define("payment_pengalangan", {
  id_galang: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  id_user: {
    type: DataTypes.STRING(12),
    allowNull: false,
  },
  id_penggalangan: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  dana: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status_pembayaran: {
    type: DataTypes.STRING(7),
    allowNull: false,
  },
});

export const type = db.define(
  "type_zakat",
  {
    id_type: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    nama: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    descripsi: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    freezeTableName: true,
  },
);
export const penyaluran = db.define(
  "penyaluran_yayasan",
  {
    id_saluran: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    id_user: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    id_distribution: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    dana: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    date: {
      type: DataTypes.STRING(11),
      allowNull: false,
    },
  },
  {
    timestamps: false,
    freezeTableName: true,
  },
);

export const penggalangan = db.define("penggalangan", {
  id_penggalangan: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  descripsi: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dana: {
    type: DataTypes.INTEGER,
  },
});
export const distribusi = db.define(
  "distribution",
  {
    id_distribution: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    nama: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    alamat: {
      type: DataTypes.STRING(25),
    },
    dana: {
      type: DataTypes.INTEGER,
    },
    descripsi: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    freezeTableName: true,
  },
);

export const history_penyaluran = db.define(
  "history_penyalura",
  {
    id_history: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    id_penggalangan: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    dana: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    freezeTableName: true,
  },
);

// user
user.hasMany(payment, { foreignKey: "id_user" });
user.hasMany(penyaluran, { foreignKey: "id_user" });
user.hasMany(pay, { foreignKey: "id_user" });

// disbusi
distribusi.hasMany(payment, { foreignKey: "id_distribution" });
distribusi.hasMany(penyaluran, { foreignKey: "id_distribution" });

// type
type.hasMany(payment, { foreignKey: "id_type" });

// payment
payment.belongsTo(user, { foreignKey: "id_user" });
payment.belongsTo(distribusi, { foreignKey: "id_distribution" });
payment.belongsTo(type, { foreignKey: "id_type" });

// saluran
penyaluran.belongsTo(user, { foreignKey: "id_user" });
penyaluran.belongsTo(distribusi, { foreignKey: "id_distribution" });

// penggalangan
penggalangan.hasMany(pay, { foreignKey: "id_penggalangan" });
penggalangan.hasMany(history_penyaluran, { foreignKey: "id_penggalangan" });
// saluran penggalangan
pay.belongsTo(user, { foreignKey: "id_user" });
pay.belongsTo(penggalangan, { foreignKey: "id_penggalangan" });

// history penggalangan
history_penyaluran.belongsTo(penggalangan, { foreignKey: "id_penggalangan" });
