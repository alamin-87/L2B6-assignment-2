import { Router } from "express";
import auth from "../../middleware/auth";
import { vehicleControllers } from "./vehicle.controller";

const router = Router();

// Add new vehicle (Admin only)
router.post("/", auth("admin"), vehicleControllers.createVehicle);

// Get all vehicles (Public)
router.get("/", vehicleControllers.getVehicles);

// Get single vehicle (Public)
router.get("/:vehicleId", vehicleControllers.getSingleVehicle);

// Update vehicle (Admin only)
router.put("/:vehicleId", auth("admin"), vehicleControllers.updateVehicle);

// Delete vehicle (Admin only)
router.delete("/:vehicleId", auth("admin"), vehicleControllers.deleteVehicle);

export const vehicleRoutes = router;
