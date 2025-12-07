import { pool } from "../../config/db";

// Check vehicle availability
const isVehicleAvailable = async (vehicleId: number) => {
  return await pool.query(
    `SELECT * FROM Bookings
     WHERE vehicle_id = $1
     AND status = 'active'`,
    [vehicleId]
  );
};

//   customerId: number,
//   vehicleId: number,
//   startDate: string,
//   endDate: string
// ) => {
//   // Check vehicle availability
//   const availability = await isVehicleAvailable(vehicleId);
//   if (availability.rows.length > 0) {
//     throw new Error("Vehicle is already booked");
//   }

//   // Get vehicle price
//   const vehicle = await pool.query(
//     `SELECT daily_rent_price FROM Vehicles WHERE id = $1`,
//     [vehicleId]
//   );
//   if (vehicle.rows.length === 0) {
//     throw new Error("Vehicle not found");
//   }

//   // PURE JS DATE CALC
//   const start = new Date(startDate);
//   const end = new Date(endDate);

//   if (isNaN(start.getTime()) || isNaN(end.getTime())) {
//     throw new Error("Invalid date format");
//   }

//   const duration = Math.ceil(
//     (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
//   );

//   if (duration <= 0) {
//     throw new Error("rent_end_date must be after rent_start_date");
//   }

//   const totalPrice = duration * Number(vehicle.rows[0].daily_rent_price);

//   // Insert booking
//   const result = await pool.query(
//     `INSERT INTO Bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
//      VALUES ($1, $2, $3, $4, $5, 'active')
//      RETURNING *`,
//     [customerId, vehicleId, startDate, endDate, totalPrice]
//   );

//   // Update vehicle status
//   await pool.query(
//     `UPDATE Vehicles SET availability_status = 'booked' WHERE id = $1`,
//     [vehicleId]
//   );

//   return result.rows[0];
// };

const createBooking = async (
  customerId: number,
  vehicleId: number,
  startDate: string,
  endDate: string
) => {
  // Check vehicle availability
  const availability = await isVehicleAvailable(vehicleId);
  if (availability.rows.length > 0) {
    throw new Error("Vehicle is already booked");
  }

  // Get vehicle price
  const vehicle = await pool.query(
    `SELECT * FROM Vehicles WHERE id = $1`,
    [vehicleId]
  );
  if (vehicle.rows.length === 0) {
    throw new Error("Vehicle not found");
  }

  // RAW JS DATE CALC
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error("Invalid date format");
  }

  const duration = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (duration <= 0) {
    throw new Error("rent_end_date must be after rent_start_date");
  }

  const totalPrice = duration * Number(vehicle.rows[0].daily_rent_price);

  // Insert booking
  const inserted = await pool.query(
    `INSERT INTO Bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
     VALUES ($1, $2, $3, $4, $5, 'active')
     RETURNING *`,
    [customerId, vehicleId, startDate, endDate, totalPrice]
  );

  const booking = inserted.rows[0];

  // Update vehicle status
  await pool.query(
    `UPDATE Vehicles SET availability_status = 'booked' WHERE id = $1`,
    [vehicleId]
  );

  // Fetch user + vehicle + booking info merged
  const fullDetails = await pool.query(
    `
    SELECT 
      b.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'email', u.email,
        'phone', u.phone,
        'role', u.role
      ) AS customer,
      json_build_object(
        'id', v.id,
        'vehicle_name', v.vehicle_name,
        'type', v.type,
        'registration_number', v.registration_number,
        'daily_rent_price', v.daily_rent_price,
        'availability_status', v.availability_status
      ) AS vehicle
    FROM Bookings b
    JOIN Users u ON b.customer_id = u.id
    JOIN Vehicles v ON b.vehicle_id = v.id
    WHERE b.id = $1
    `,
    [booking.id]
  );

  return fullDetails.rows[0];
};
//   return await pool.query(`SELECT * FROM Bookings`);
// };

// const getUserBookings = async (userId: number) => {
//   return await pool.query(
//     `SELECT * FROM Bookings WHERE customer_id = $1`,
//     [userId]
//   );
// };
const getAllBookings = async () => {
  const result = await pool.query(`
    SELECT 
      b.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'email', u.email,
        'phone', u.phone,
        'role', u.role
      ) AS customer,
      json_build_object(
        'id', v.id,
        'vehicle_name', v.vehicle_name,
        'type', v.type,
        'registration_number', v.registration_number,
        'daily_rent_price', v.daily_rent_price,
        'availability_status', v.availability_status
      ) AS vehicle
    FROM Bookings b
    JOIN Users u ON b.customer_id = u.id
    JOIN Vehicles v ON b.vehicle_id = v.id
  `);

  return result.rows;
};

const getUserBookings = async (userId: number) => {
  const result = await pool.query(`
    SELECT 
      b.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'email', u.email,
        'phone', u.phone,
        'role', u.role
      ) AS customer,
      json_build_object(
        'id', v.id,
        'vehicle_name', v.vehicle_name,
        'type', v.type,
        'registration_number', v.registration_number,
        'daily_rent_price', v.daily_rent_price,
        'availability_status', v.availability_status
      ) AS vehicle
    FROM Bookings b
    JOIN Users u ON b.customer_id = u.id
    JOIN Vehicles v ON b.vehicle_id = v.id
    WHERE b.customer_id = $1
  `, [userId]);

  return result.rows;
};

//   const booking = await pool.query(
//     `SELECT * FROM Bookings WHERE id = $1`,
//     [bookingId]
//   );

//   if (booking.rows.length === 0) {
//     throw new Error("Booking not found");
//   }

//   const b = booking.rows[0];

//   const now = new Date();
//   const start = new Date(b.rent_start_date);

//   if (action === "cancel") {
//     if (loggedInUser.role !== "admin" && loggedInUser.id !== b.customer_id) {
//       throw new Error("You cannot cancel others' bookings");
//     }

//     if (now > start) {
//       throw new Error("Booking already started — cannot cancel");
//     }

//     await pool.query(
//       `UPDATE Bookings SET status = 'cancelled' WHERE id = $1`,
//       [bookingId]
//     );

//     await pool.query(
//       `UPDATE Vehicles SET availability_status = 'available' WHERE id = $1`,
//       [b.vehicle_id]
//     );
//   }

//   if (action === "return") {
//     if (loggedInUser.role !== "admin") {
//       throw new Error("Only admins can mark returned");
//     }

//     await pool.query(
//       `UPDATE Bookings SET status = 'returned' WHERE id = $1`,
//       [bookingId]
//     );

//     await pool.query(
//       `UPDATE Vehicles SET availability_status = 'available' WHERE id = $1`,
//       [b.vehicle_id]
//     );
//   }

//   return await pool.query(`SELECT * FROM Bookings WHERE id = $1`, [bookingId]);
// };
const updateBooking = async (bookingId: string, loggedInUser: any, action: string) => {
  // Start transaction
  await pool.query('BEGIN');
  try {
    const bookingResult = await pool.query(
      `SELECT * FROM Bookings WHERE id = $1`,
      [bookingId]
    );

    if (bookingResult.rows.length === 0) {
      throw new Error("Booking not found");
    }

    const booking = bookingResult.rows[0];
    const now = new Date();
    const start = new Date(booking.rent_start_date);

    // Handle cancel
    if (action === "cancel") {
      if (loggedInUser.role !== "admin" && loggedInUser.id !== booking.customer_id) {
        throw new Error("You cannot cancel others' bookings");
      }

      if (now > start) {
        throw new Error("Booking already started — cannot cancel");
      }

      await pool.query(
        `UPDATE Bookings SET status = 'cancelled' WHERE id = $1`,
        [bookingId]
      );

      await pool.query(
        `UPDATE Vehicles SET availability_status = 'available' WHERE id = $1`,
        [booking.vehicle_id]
      );
    }

    // Handle return
    if (action === "return") {
      if (loggedInUser.role !== "admin") {
        throw new Error("Only admins can mark returned");
      }

      await pool.query(
        `UPDATE Bookings SET status = 'returned' WHERE id = $1`,
        [bookingId]
      );

      await pool.query(
        `UPDATE Vehicles SET availability_status = 'available' WHERE id = $1`,
        [booking.vehicle_id]
      );
    }

    // Fetch full merged booking info
    const fullBooking = await pool.query(`
      SELECT 
        b.*,
        json_build_object(
          'id', u.id,
          'name', u.name,
          'email', u.email,
          'phone', u.phone,
          'role', u.role
        ) AS customer,
        json_build_object(
          'id', v.id,
          'vehicle_name', v.vehicle_name,
          'type', v.type,
          'registration_number', v.registration_number,
          'daily_rent_price', v.daily_rent_price,
          'availability_status', v.availability_status
        ) AS vehicle
      FROM Bookings b
      JOIN Users u ON b.customer_id = u.id
      JOIN Vehicles v ON b.vehicle_id = v.id
      WHERE b.id = $1
    `, [bookingId]);

    await pool.query('COMMIT');
    return fullBooking.rows[0];
  } catch (err) {
    await pool.query('ROLLBACK');
    throw err;
  }
};



export const bookingServices = {
  createBooking,
  getAllBookings,
  getUserBookings,
  updateBooking,
};
