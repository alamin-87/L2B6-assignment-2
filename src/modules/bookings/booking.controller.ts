import { Request, Response } from "express";
import { bookingServices } from "./booking.service";
import { JwtPayload } from "jsonwebtoken";

//   try {
//     const { vehicle_id, rent_start_date, rent_end_date } = req.body;
//     const loggedInUser: JwtPayload | undefined = req.user;

//     // Create booking
//     const result = await bookingServices.createBooking(
//       loggedInUser?.id,
//       vehicle_id,
//       rent_start_date,
//       rent_end_date
//     );

//     res.status(201).json({
//       success: true,
//       message: "Booking created successfully",
//       data: result,
//     });
//   } catch (err: any) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };
const createBooking = async (req: Request, res: Response) => {
  try {
    const { vehicle_id, rent_start_date, rent_end_date } = req.body;
    const loggedInUser = req.user;

    const result = await bookingServices.createBooking(
      Number(loggedInUser?.id),
      Number(vehicle_id),
      rent_start_date,
      rent_end_date
    );

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};
//   try {
//     const loggedInUser = req.user;

//     let result;
//     if (loggedInUser?.role === "admin") {
//       result = await bookingServices.getAllBookings();
//     } else {
//       result = await bookingServices.getUserBookings(loggedInUser?.id);
//     }

//     res.status(200).json({
//       success: true,
//       data: result.rows,
//     });
//   } catch (err: any) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };
const getBookings = async (req: Request, res: Response) => {
  try {
    const loggedInUser = req.user;

    let bookings;
    if (loggedInUser?.role === "admin") {
      bookings = await bookingServices.getAllBookings();
    } else {
      bookings = await bookingServices.getUserBookings(loggedInUser?.id);
    }

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//   try {
//     const { bookingId } = req.params;
//     const loggedInUser = req.user;
//     const { action } = req.body; // "cancel" or "return"

//     const result = await bookingServices.updateBooking(
//       bookingId as unknown as string,
//       loggedInUser,
//       action
//     );

//     res.status(200).json({
//       success: true,
//       message: "Booking updated successfully",
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };
const updateBooking = async (req: Request, res: Response) => {
  try {
    const { bookingId } = req.params;
    const loggedInUser = req.user;
    const { action } = req.body; // "cancel" or "return"

    const result = await bookingServices.updateBooking(
      bookingId as string,
      loggedInUser,
      action
    );

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const bookingControllers = {
  createBooking,
  getBookings,
  updateBooking,
};
