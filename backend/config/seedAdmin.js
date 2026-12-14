//function that creates initial admin if does'nt exists
import User from "../models/User.js";
import bcrypt from "bcryptjs";

const seedAdmin = async () => {
  try {
    if (
      !process.env.ADMIN_NAME ||          //admin credentials must be on .env file
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD
    ) {
      throw new Error("Admin is missing");
    }

    const admin = await User.findOne({    //search for admin in db and stores on admin
      where: {
        email: process.env.ADMIN_EMAIL,
      },
    });

    if (!admin) {                           //if admin doesn't exists
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);  //salt is randomly generated value that bcrypt adds to the password hashing process(hashing efforts 8 - lower, 10 - higher, 12 - still higher and 14 - much higher)

      await User.create({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin created successfully");
    } else {
      console.log("Admin already exists");
    }
  } catch (error) {
    console.log("Admin creation failed:", error.message);
    throw error;
  }
};

export default seedAdmin;
