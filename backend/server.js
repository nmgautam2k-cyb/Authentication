import "dotenv/config";
import cookieParser from "cookie-parser";
import "./config/googleStrategy.js";
import passport from "passport";
import cors from "cors";
import express from "express";
import sequelize from "./config/database.js";
import seedAdmin from "./config/seedAdmin.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";

const app = express();                      //middleware helps to communicates frontend with backend even both comes fro different origin


app.use(                                    
  cors({
    origin: "http://127.0.0.1:3000",
    credentials:true,
  }),
);
app.use(express.json());                    //parses data and available through req.body which gets from frontend
app.use(cookieParser());
app.use(passport.initialize());             //passport middleware

app.use("/api/auth", authRoutes);          //server connects to the invidiual server
app.use("/api/admin", adminRoutes);
app.use("/api/customer", customerRoutes);

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    await sequelize.sync();
    console.log("Tables created successfully");

    await seedAdmin();          //seeds the admin into DB if not exists

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server error:", error.message);
  }
};
startServer();
