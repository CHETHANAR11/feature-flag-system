import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
//import { superAdminLogin } from "./controllers/superAdminController.js";
import superRouters from "./routes/superAdminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import featureFlagRoutes from "./routes/featureFlagRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/super-admin",superRouters);
app.use("/api/auth", authRoutes);
app.use("/api/feature-flags", featureFlagRoutes);
app.use("/api/user", userRoutes);

const startServer = async () => {
  await connectDB(); //it returns a promise
  app.listen(process.env.PORT, () => {
    console.log(`Server running on PORT ${process.env.PORT}`);
  });
};

startServer();
