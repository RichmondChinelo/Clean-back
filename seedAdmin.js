import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import Admin from "./models/Admin.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
  const existingAdmin = await Admin.findOne({
    email: "racsanne123@gmail.com",
  });

  if (existingAdmin) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashedPassword = await bcrypt.hash("admin123", 10);

  await Admin.create({
    email: "racsanne123@gmail.com",
    password: hashedPassword,
  });

  console.log("Admin created successfully");
  process.exit();
};

createAdmin();