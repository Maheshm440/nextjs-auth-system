import { findUserByEmail } from "../../../../models/User";
import bcrypt from "bcryptjs";
import { signToken, setAuthCookie } from "../../../../utils/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "Email and password are required" });

  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken({ sub: user._id?.toString(), email: user.email });
    setAuthCookie(res, token);
    return res.status(200).json({ message: "Logged in", user: { id: user._id, email: user.email } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
}
