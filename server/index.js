import express from 'express';
import dotenv from "dotenv";
import authRoutes from './routes/auth.js';
import connectDB from './config/database.js';
import morgan from "morgan";
import categoryRoutes from './routes/category.js';
import productRoutes from './routes/product.js';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

dotenv.config();
connectDB();

const app = express();

//middlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

//routes
app.use("/api", authRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);
// swagger route
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const port =  process.env.PORT || 8000;

app.listen(port, () => {
    console.log(`Node server is running on port http://localhost:${port}`);
    console.log(`Swagger docs at http://localhost:${port}/api-docs`);
});

