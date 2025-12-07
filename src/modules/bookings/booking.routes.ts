import { Router } from "express";
import auth from "../../middleware/auth";
import { bookingControllers } from "./booking.controller";

const router = Router();

// Create booking (Customer or Admin)
router.post("/", auth("admin", "customer"), bookingControllers.createBooking);

// Get bookings (role-based)
router.get("/", auth("admin", "customer"), bookingControllers.getBookings);

// Update booking (cancel or return)
router.put("/:bookingId", auth("admin", "customer"), bookingControllers.updateBooking);

export const bookingRoutes = router;
