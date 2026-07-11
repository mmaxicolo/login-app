import express  from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRouter from "./routes/auth.routes.js";
import ingredientesRouter from "./routes/ingredientes.routes.js";
import productosRouter from "./routes/productos.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();


app.use(cors({
    origin: process.env.ALLOWED_ORIGIN?.split(' ') || 'http://localhost:5137',
    credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json())
app.use(cookieParser());

app.use('/api' ,authRouter);
app.use('/ingredientes',ingredientesRouter);
app.use('/productos',productosRouter);

app.use(errorHandler);

export default app;