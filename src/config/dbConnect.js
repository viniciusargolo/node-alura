import mongoose from "mongoose";

async function conectaNaDatabase() {
  await mongoose.connect(process.env.MONGO_URI);
  return mongoose.connection;
}

export default conectaNaDatabase;