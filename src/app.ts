import express, { NextFunction, Request, Response } from "express";
import logger from "./middleware/logger";
import initDB from "./config/db";
import { Pool } from "pg";
import { userRoute } from "./modules/user/user.routes";
import { authRoutes } from "./modules/auth/auth.route";
import { vehicleRoutes } from "./modules/vehicles/vehicle.route";
import { bookingRoutes } from "./modules/bookings/booking.routes";
const app = express();
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// Initialize the database
initDB();

app.get("/", logger, (req: Request, res: Response) => {
  res.send("Vehicle Rental System");
});

app.use("/api/v1/auth", logger, authRoutes);
app.use("/api/v1/users", logger, userRoute);
app.use("/api/v1/vehicles", logger, vehicleRoutes);
app.use("/api/v1/bookings", logger, bookingRoutes);
// auth routes
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;