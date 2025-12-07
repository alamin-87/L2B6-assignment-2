import { pool } from "../../config/db";

const createVehicle = async (payload: Record<string, unknown>) => {
  const { vehicle_name, type, registration_number, daily_rent_price } = payload;
  return await pool.query(
    `INSERT INTO Vehicles (vehicle_name, type, registration_number, daily_rent_price)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [vehicle_name, type, registration_number, daily_rent_price]
  );
};

const getVehicles = async () => {
  return await pool.query(`SELECT * FROM Vehicles`);
};

const getSingleVehicle = async (id: string) => {
  return await pool.query(`SELECT * FROM Vehicles WHERE id = $1`, [id]);
};

const updateVehicle = async (
  id: string,
  vehicle_name?: string,
  type?: string,
  daily_rent_price?: number,
  availability_status?: string
) => {
  return await pool.query(
    `UPDATE Vehicles
     SET vehicle_name = $1,
         type = $2,
         daily_rent_price = $3,
         availability_status = $4
     WHERE id = $5
     RETURNING *`,
    [vehicle_name, type, daily_rent_price, availability_status, id]
  );
};

const deleteVehicle = async (id: string) => {
  return await pool.query(`DELETE FROM Vehicles WHERE id = $1 RETURNING *`, [
    id,
  ]);
};

// Check active bookings
const checkActiveBookings = async (vehicleId: string) => {
  return await pool.query(
    `SELECT * FROM Bookings WHERE vehicle_id = $1 AND status = 'active'`,
    [vehicleId]
  );
};

export const vehicleServices = {
  createVehicle,
  getVehicles,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
  checkActiveBookings,
};
