import Ingrediente from "../models/ingrediente.models.js";
import Producto from "../models/producto.models.js";
import { AppError } from "../libs/errors.js";

export const getIngredientes = async (req, res, next) => {
  try {
    const ingredientes = await Ingrediente.find({ userId: req.user.id });
    res.json({ ingredientes });
  } catch (error) {
    next(error);
  }
};

export const createIngrediente = async (req, res, next) => {
  try {
    const { name, cost, unit, amount } = req.body;
    const newIngrediente = new Ingrediente({
      userId: req.user.id,
      name,
      cost,
      unit,
      amount,
    });
    
    await newIngrediente.save();
    res.status(201).json(newIngrediente);
  } catch (error) {
    next(error);
  }
};

export const updateIngrediente = async (req, res, next) => {
  try {
    const { name, cost, unit, amount } = req.body;
    const { id } = req.params;

    const ingrediente = await Ingrediente.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { name, cost, unit, amount },
      { new: true, runValidators: true }
    );

    if (!ingrediente) throw new AppError("Ingrediente no encontrado", 404);
    res.json(ingrediente);
  } catch (error) {
    next(error);
  }
};

export const deleteIngrediente = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verifica si algún producto utiliza el ingrediente
    const productoConIngrediente = await Producto.findOne({
      userId: req.user.id,
      "ingredientes.id": id,
    });

    if (productoConIngrediente) {
      throw new AppError(
        "El ingrediente está siendo utilizado por al menos un producto. No se puede eliminar.",
        400
      );
    }

    const ingrediente = await Ingrediente.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!ingrediente) throw new AppError("Ingrediente no encontrado", 404);

    res.json({ message: "Ingrediente eliminado correctamente" });
  } catch (error) {
    next(error);
  }
};

export const getAIngrediente = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ingrediente = await Ingrediente.findOne({
      _id: id,
      userId: req.user.id,
    });
    
    if (!ingrediente) throw new AppError("Ingrediente no encontrado", 404);
    
    res.json(ingrediente);
  } catch (error) {
    next(error);
  }
};