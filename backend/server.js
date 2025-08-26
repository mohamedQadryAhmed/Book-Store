import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import authRoute from './routes/auth.route.js';

const app = express();
const port = process.env.PORT || 3000;
const allowedOrigins = ['http://localhost:5173'];

await connectDB();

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

app.listen(port, () => {
  console.log(`✔️  Server is running at http://localhost:${port}`);
});
