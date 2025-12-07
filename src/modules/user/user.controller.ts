import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userServices } from "./user.service";
import { JwtPayload } from "jsonwebtoken";

// const createUser = async (req: Request, res: Response) => {
//   console.log(req.body);
//   try {
//     const result = await userServices.createUser(req.body);
//     res.status(201).json({
//       success: true,
//       message: "User created successfully",
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };
// get user api
const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUsers();
    const user = req.user as JwtPayload;
    console.log(`user in controller`, user);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
// update user controller
const updateUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { name, email, phone, role } = req.body;
  try {
    const result = await userServices.updateUser(
      userId as unknown as string,
      name,
      email,
      phone,
      role
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        data: result.rows[0],
        message: "User updated successfully",
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
// delete user controller
const deleteUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const result = await userServices.deleteUser(userId as unknown as string);
  try {
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        data: result.rows[0],
        message: "User deleted successfully",
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}
export const userControllers = {
  // createUser,
  getUsers,
  updateUser,
  deleteUser,
};
