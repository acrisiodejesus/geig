import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { validateEmail, validatePassword, sanitizeObject } from "@/lib/validation";
import { securityConfig } from "@/config/security";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = sanitizeObject(body);

    // Validação dos dados de entrada
    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      );
    }

    if (!validatePassword(password)) {
      return NextResponse.json(
        { error: "Senha inválida" },
        { status: 400 }
      );
    }

    // 🔑 Faz login no Firebase
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();

    // 🔒 Salva o token no cookie HTTP-Only
    const response = NextResponse.json({ message: "Login bem-sucedido" });
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: true, // Sempre usar HTTPS
      sameSite: "strict",
      path: "/",
      maxAge: securityConfig.auth.tokenExpiration / 1000, // Converter para segundos
    });

    return response;
  } catch (error: any) {
    console.error("❌ Erro ao fazer login:", error.code);

    // Mensagens de erro genéricas para não expor informações sensíveis
    const errorMessages: Record<string, string> = {
      'auth/invalid-email': 'Credenciais inválidas',
      'auth/user-disabled': 'Conta desativada',
      'auth/user-not-found': 'Credenciais inválidas',
      'auth/wrong-password': 'Credenciais inválidas',
      'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde',
    };

    return NextResponse.json(
      { error: errorMessages[error.code] || 'Erro ao fazer login' },
      { status: 401 }
    );
  }
}