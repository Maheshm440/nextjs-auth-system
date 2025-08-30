import { createUser, findUserByEmail } from "../../../../models/User";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  const { email, password } = req.body || {};

  if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

  try {
    const exists = await findUserByEmail(email);
    if (exists) return res.status(409).json({ message: "Email already registered" });

    const user = await createUser(email, password);
    return res.status(201).json({ message: "Registered successfully", user });
  } catch (e) {
    if (e?.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
}
