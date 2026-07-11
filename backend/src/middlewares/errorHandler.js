import { AppError } from "../libs/errors.js";

export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;

  // Handle Zod Validation Errors
  if (err.name === "ZodError") {
    return res.status(400).json(err.errors.map((e) => e.message));
  }

  // Handle MongoDB Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = field === 'mail' ? 'El correo ya está en uso' : `El valor para el campo '${field}' ya está en uso.`;
    return res.status(400).json([message]);
  }

  // Generic Response for Production
  if (process.env.NODE_ENV === "production") {
    if (err.isOperational) {
      return res.status(err.statusCode).json([err.message]);
    }
    // Log unexpected errors
    console.error("ERROR 💥", err);
    return res.status(500).json(["Algo salió mal en el servidor."]);
  }

  // Detailed Response for Development
  return res.status(err.statusCode).json([err.message || "Error desconocido"]);
};
