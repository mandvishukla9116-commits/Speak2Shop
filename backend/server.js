import "./src/config/env.js";
import mongoose from "mongoose";
import app from "./src/app.js";

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Speak2Shop Backend is Working!");
});

async function startServer() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes("<db_password>")) {
    throw new Error("Set MONGODB_URI in backend/.env with your actual MongoDB password.");
  }

  await mongoose.connect(uri);
  console.log(`MongoDB connected to database "${mongoose.connection.name}".`);

  app.listen(PORT, () => {
    console.log(`Speak2Shop backend running on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error(`Speak2Shop backend could not start: ${error.message}`);
  process.exitCode = 1;
});