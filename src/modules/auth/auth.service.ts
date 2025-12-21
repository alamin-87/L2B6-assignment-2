import { pool } from "../../config/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUser = async (email: string, password: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  if (result.rows.length === 0) {
    throw new Error("User not found");
  }
  const user = result.rows[0];
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("Invalid password");
  }
  const jwtSecret = config.jwt_secret as string;
  const token = jwt.sign(
    { name: user.name, email: user.email, id: user.id, role: user.role },
    jwtSecret as string,
    { expiresIn: "7d" }
  );
  // const bearerToken = `Bearer ${token}`;
  const bearerToken = `${token}`;

  return { token: bearerToken, user };
  // console.log(token, user);
  // return { token, user };
};
const signInUser = async (payload: Record<string, unknown>) => {
  const { name, email, password, phone, role } = payload;
  const hashedPass = await bcrypt.hash(password as string, 10);
  const result = await pool.query(
    `INSERT INTO users (name, email, password, phone, role) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [name, email, hashedPass, phone, role]
  );
  return result;
};

export const authServices = {
  loginUser,
  signInUser
};
