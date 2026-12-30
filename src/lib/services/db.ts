import "server-only";
import mysql from "mysql2/promise";

/** The hostel-management database (MySQL on Hostinger), shared by availability and leads. */
export function hasDatabase() {
  return Boolean(process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME);
}

let pool: mysql.Pool | undefined;
export function db() {
  pool ??= mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 2,
    connectTimeout: 5000,
    enableKeepAlive: true,
    // DB_SSL=1 encrypts the connection and checks the server certificate (Hostinger's is a valid
    // Let's Encrypt certificate for *.hstgr.io, so DB_HOST must be the hstgr.io hostname, not the IP).
    ...(process.env.DB_SSL === "1" ? { ssl: { rejectUnauthorized: true, minVersion: "TLSv1.2" } } : {}),
  });
  return pool;
}
