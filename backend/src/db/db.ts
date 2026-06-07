import sql from "mssql";
import dotenv from "dotenv" /*PARA PODER CONECTAR .ENV CON EL CODIGO*/;

dotenv.config();

const dbHost = process.env.DB_HOST || "127.0.0.1";
const [server = "127.0.0.1", parsedInstance] = dbHost.split("\\");
const instanceName = process.env.DB_INSTANCE || parsedInstance;

const config: sql.config = {
  server,
  port: instanceName
    ? undefined
    : process.env.DB_PORT
      ? Number(process.env.DB_PORT)
      : 1433,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true,
    instanceName,
  },
};

export default config;

export const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then((pool) => {
    console.log("Connected to MSSQL");
    return pool;
  })
  .catch((err) => {
    console.error(`Connection to server failed: ${err}`);
    throw err;
  });
