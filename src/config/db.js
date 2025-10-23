import { MongoClient } from "mongodb";

// Replace <db_password> with your actual password
const uri = "mongodb+srv://manishadekkapati_db_user:<db_password>@cluster0.z7tzrew.mongodb.net/campusEvents?retryWrites=true&w=majority";

const client = new MongoClient(uri);

const connectDB = async () => {
  try {
    await client.connect();
    console.log("MongoDB Connected");
    return client.db(); // gives access to your database
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;
