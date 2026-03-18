import mongoose from "mongoose";

async function conectaNaDatabase() {
  await mongoose.connect("mongodb+srv://admin:q2pAMOYgabbyNiPv@cluster0.zpkg8oz.mongodb.net/livraria?appName=Cluster0");
  return mongoose.connection;
}

export default conectaNaDatabase;