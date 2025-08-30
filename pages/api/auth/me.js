import clientPromise from "../../../../lib/mongodb";
import { getTokenFromReq, verifyToken } from "../../../../utils/auth";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ message: "Method not allowed" });

  const token = getTokenFromReq(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload) return res.status(401).json({ message: "Not authenticated" });

  try {
    const client = await clientPromise;
    const db = client.db("nextjs_auth_demo");
    const user = await db.collection("users").findOne({ _id: new (await import("mongodb")).ObjectId(payload.sub) }, { projection: { email: 1 } });
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user: { id: user._id, email: user.email } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
}
