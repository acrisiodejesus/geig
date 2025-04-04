import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // 🔑 Faz login no Firebase
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();

    console.log("✅ Token recebido:", token);

    // 🔒 Salva o token no cookie HTTP-Only
    const response = NextResponse.json({ message: "Login bem-sucedido" });
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" ? true : false, // Apenas em produção (HTTPS)
      sameSite: "strict",
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("❌ Erro ao fazer login:", error);
    return NextResponse.json({ error: "Erro ao salvar o token no cookie" }, { status: 401 });
  }
}