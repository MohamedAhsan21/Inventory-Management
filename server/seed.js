import dotenv from "dotenv";
import connectDB from "./db/connection.js";
import Product from "./models/user.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear old
    await Product.deleteMany();
    console.log("🗑️ Old products removed");

    // Insert sample data
    const products = [
      {
        productName: "Dell Inspiron 15",
        productID: "P1001",
        description: "15-inch laptop with Intel i5, 8GB RAM, 512GB SSD",
        quantity: 50,
        reOrderLevel: 10,
        modelName: "Inspiron-15-2025",
      },
      {
        productName: "Samsung Galaxy S24",
        productID: "P1002",
        description: "Latest Android smartphone with 5G support",
        quantity: 80,
        reOrderLevel: 20,
        modelName: "Galaxy-S24",
      },
      {
        productName: "HP LaserJet Pro",
        productID: "P1003",
        description: "High-speed wireless office printer",
        quantity: 30,
        reOrderLevel: 5,
        modelName: "LJ-Pro-M404",
      },
    ];

    await Product.insertMany(products);
    console.log("✅ Products seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding data:", error.message);
    process.exit(1);
  }
};

seedProducts();
