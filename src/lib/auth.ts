
import { NextApiRequest, NextApiResponse } from "next";
import { getAuth } from "firebase-admin/auth";

export async function authMiddleware(req: NextApiRequest, res: NextApiResponse, next: Function) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Não autorizado" });
  }

  try {
    const decodedToken = await getAuth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Token inválido" });
  }
}
