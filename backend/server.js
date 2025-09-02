import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import authRoute from './routes/auth.route.js';
import productRoute from './routes/product.route.js';
import cloudinaryConnect from './config/cloudinary.js';

const app = express();
const port = process.env.PORT || 3000;
const allowedOrigins = ['http://localhost:5173'];

await connectDB(); // Connect to mongo database
await cloudinaryConnect(); // Setup cloudinary for image storage

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use('/api/auth', authRoute);
app.use('/api/products', productRoute);

app.listen(port, () => {
  console.log(`✔️  Server is running at http://localhost:${port}`);
});
