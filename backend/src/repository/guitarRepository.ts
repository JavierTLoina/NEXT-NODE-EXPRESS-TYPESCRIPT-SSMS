import { poolPromise } from "../db/db.js";

export const getAllGuitars = async () => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM dbo.guitars");
    return result.recordset;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
