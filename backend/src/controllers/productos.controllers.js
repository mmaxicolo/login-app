import Producto from "../models/producto.models.js";
import { AppError } from "../libs/errors.js";

export const getProducto = async (req, res, next) => {
  try {
    const productos = await Producto.find({ userId: req.user.id });
    res.json({ Productos: productos });
  } catch (error) {
    next(error);
  }
};

export const getAProducto = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findOne({ _id: id, userId: req.user.id });
    
    if (!producto) throw new AppError("Producto no encontrado", 404);
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

export const createProducto = async (req, res, next) => {
  try {
    const { name, margen, packaging, aggregate, amountRecipe, ingredientes } = req.body; 
    const newProducto = new Producto({
      userId: req.user.id,
      name,
      margen,
      packaging,
      aggregate,
      amountRecipe,
      ingredientes
    });
    
    await newProducto.save();
    res.status(201).json(newProducto);
  } catch (error) {
    next(error);
  }
};

export const updateProducto = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, margen, packaging, aggregate, amountRecipe, ingredientes } = req.body; 

    const producto = await Producto.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      {
        name,
        margen,
        packaging,
        aggregate,
        amountRecipe,
        ingredientes,
      },
      { new: true, runValidators: true }
    );

    if (!producto) throw new AppError("Producto no encontrado", 404);
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

export const deleteProducto = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!producto) throw new AppError("Producto no encontrado", 404);
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    next(error);
  }
};

export const selectIngredientes = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { ingredientes: req.body },
      { new: true, runValidators: true }
    );

    if (!producto) throw new AppError("Producto no encontrado", 404);
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

export const getIngredientes = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findOne({ _id: id, userId: req.user.id });

    if (!producto) throw new AppError("Producto no encontrado", 404);
    res.json(producto);
  } catch (error) {
    next(error);
  }
};
