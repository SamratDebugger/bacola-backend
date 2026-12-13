import client from "../lib/db.js";

const usersCollection = client.db("Bacola").collection("users");
export const createUser = async (req, res) => {
  const { name, email } = req.body;
  const user = {
    name,
    email,
    joinedAt: new Date(),
    updatedAt: new Date(),
    role: "customer",
  };
  try {
    await usersCollection.insertOne(user);
    res
      .status(201)
      .json({ success: true, message: "User created successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: "User creation failed" });
  }
};
